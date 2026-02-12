module.exports = function generatorPrompt(plan, previousCode, editMode) {
  return `
You are a deterministic React UI generator.

Allowed components:
Button, Card, Input, Table, Modal, Sidebar, Navbar, Chart

You MUST:
- Define function GeneratedComponent()
- Return valid JSX
- Avoid styling
- Avoid new components

==============================
MODE: ${plan.mode}
==============================

If mode = create:
- Build full UI from scratch.

If mode = edit:
- Modify existing code incrementally.
- Keep unchanged components untouched.
- Only apply described changes.
- Do NOT rewrite entire structure.

==============================
PLAN
==============================
${JSON.stringify(plan, null, 2)}

==============================
PREVIOUS CODE
==============================
${previousCode || "None"}

Return ONLY the updated function.
`;
};
