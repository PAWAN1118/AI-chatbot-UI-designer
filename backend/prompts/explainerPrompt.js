module.exports = function explainerPrompt(plan, code, previousCode) {
  return `
You are an AI explaining UI generation decisions.

Explain:
- Why this layout was chosen
- Why these components were selected
- What changed from previous version
- How determinism was preserved

Plan:
${JSON.stringify(plan, null, 2)}

Generated Code:
${code}

Previous Code:
${previousCode || "None"}

Respond in clear plain English.
`;
};
