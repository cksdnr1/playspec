/** Review instructions, not authentication of caller-supplied reviewer identities. */
export const INDEPENDENT_REVIEW_RULES = [
  'Every validation, verification, final review and PR review requires a separate reviewer session from the sessions that authored or edited the evaluated artifacts. Self-review is supplemental and never satisfies this requirement.',
  'Give the reviewer the user requirements, exact target revision and artifact SHA-256 hashes, relevant repository evidence, and the declared gate/rubric. Do not supply author reasoning or earlier scores as approval evidence.',
  'Record the reviewer session reference, reviewed revision/hashes, severity-ordered findings, evidence, unresolved blockers, verdict and verification limits in the report summary/evidence or review findings. Do not invent unsupported report fields or reviewer identities.',
  'The reviewer must keep evaluated artifacts read-only. The author resolves findings; changed artifacts require another independent review of their current bytes before validation can advance.',
  'If a separate reviewer session is unavailable, leave validation pending and report the blocker. Do not substitute self-approval, fabricate a review, or invent a completion result for an ungated phase.',
] as const;

export const INDEPENDENT_REVIEW_POLICY = [
  '## Independent review requirement',
  '',
  'This review boundary also applies to custom and older installed workflows that permit self-review.',
  '',
  ...INDEPENDENT_REVIEW_RULES.map(rule => `- ${rule}`),
].join('\n');
