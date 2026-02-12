const axios = require("axios");
const plannerPrompt = require("../prompts/plannerPrompt");

module.exports = async function planner(userPrompt, previousCode, editMode) {
  const prompt = plannerPrompt(userPrompt, previousCode, editMode);

  const response = await axios.post(
    process.env.LLM_API_URL,
    {
      model: process.env.LLM_MODEL,
      messages: [{ role: "user", content: prompt }],
      temperature: 0
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.LLM_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return JSON.parse(response.data.choices[0].message.content);
};
