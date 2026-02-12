const axios = require("axios");
const explainerPrompt = require("../prompts/explainerPrompt");

module.exports = async function explainer(plan, code, previousCode) {
  const prompt = explainerPrompt(plan, code, previousCode);

  const response = await axios.post(
    process.env.LLM_API_URL,
    {
      model: process.env.LLM_MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.LLM_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;
};
