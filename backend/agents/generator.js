const axios = require("axios");
const generatorPrompt = require("../prompts/generatorPrompt");
const validateCode = require("../validators/validateCode");

module.exports = async function generator(plan, previousCode, editMode) {
  const prompt = generatorPrompt(plan, previousCode, editMode);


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

  const code = response.data.choices[0].message.content;

  validateCode(code);

  return code;
};
