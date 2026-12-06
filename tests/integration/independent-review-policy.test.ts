import { expect, it } from 'vitest';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { auditWorkspace } from '../helpers/auditWorkspace.js';

it('supplies independent review instructions to custom gated CLI and MCP prompts without changing the gate', async () => {
  const w = await auditWorkspace();
  try {
    w.definition.phases.a.gate = {
      results: ['approved', 'needs_revision'],
      nextByResult: { approved: 'b', needs_revision: 'a' },
      validation: { reportPath: 'docs/review.yaml', artifactPaths: ['docs/target.md'], threshold: 87 },
    };
    await w.writeWorkflow();
    await mkdir(path.join(w.dir, 'docs'), { recursive: true });
    await writeFile(path.join(w.dir, 'docs/target.md'), '# Unreviewed target\n');
    await w.store.createTask({ id: 'custom', title: 'Custom gate', workflow: 'audit' });
    const initialPhase = (await w.store.getTask('custom')).currentPhase;

    const cli = await w.core.renderNextPrompt('custom');
    const mcp = await w.core.renderPhaseExecution('custom');
    for (const prompt of [cli, mcp.prompt]) {
      expect(prompt.match(/## Independent review requirement/g)).toHaveLength(1);
      expect(prompt).toContain('requires a separate reviewer session');
      expect(prompt).toContain('Self-review is supplemental and never satisfies');
      expect(prompt).toContain('leave validation pending');
      expect(prompt).toContain('changed artifacts require another independent review');
    }
    expect(mcp.execution.validation?.threshold).toBe(87);
    expect(mcp.execution.allowedResults).toEqual(['approved', 'needs_revision']);
    expect(mcp.execution.validation?.rules.join('\n')).toContain('reviewer session reference');
    expect(mcp.execution.phaseId).toBe('a');
    expect((await w.store.getTask('custom')).currentPhase).toBe(initialPhase);
  } finally { await w.cleanup(); }
});

it('requires independent review for custom ungated final phases without inventing a completion result', async () => {
  const w = await auditWorkspace();
  try {
    await w.store.createTask({ id: 'custom', title: 'Custom final review', workflow: 'audit' });
    await w.core.setCurrentPhase('custom', 'c');
    const rendered = await w.core.renderPhaseExecution('custom');
    expect(rendered.prompt).toContain('final review and PR review requires a separate reviewer session');
    expect(rendered.prompt).toContain('Do not substitute self-approval');
    expect(rendered.prompt).toContain('invent a completion result for an ungated phase');
    expect(rendered.execution.validation).toBeNull();
    expect(rendered.execution.allowedResults).toEqual([]);
    expect(rendered.execution.resultRequired).toBe(false);
    expect((await w.store.getTask('custom')).currentPhase).toBe('c');
  } finally { await w.cleanup(); }
});
