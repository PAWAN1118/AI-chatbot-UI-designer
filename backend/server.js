require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(
  path.join(__dirname, "../frontend/dist")
));

/* ---------------------------
   Health Check
---------------------------- */
app.get("/", (req, res) => {
  res.send("Backend running with Gemini REST 🚀");
});

/* ---------------------------
   Generate React UI
---------------------------- */
app.post("/generate", async (req, res) => {
  try {
    console.log("Request received at /generate");

    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt missing" });
    }

    const MODEL_NAME = "gemini-2.5-flash";

const strictPrompt = `
You are a React UI generator.

IMPORTANT RULES:
- Return ONLY pure JavaScript.
- DO NOT use JSX.
- DO NOT use <div> syntax.
- Use React.createElement only.
- Must return a function named GeneratedComponent.
- No markdown.
- No explanation.
- No backticks.

Example format:

function GeneratedComponent() {
  return React.createElement(
    "div",
    { style: { padding: "20px" } },
    React.createElement("h1", null, "Title"),
    React.createElement("p", null, "Hello World")
  );
}

User Request:
${prompt}
`;


    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/${MODEL_NAME}:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: strictPrompt }]
          }
        ]
      }
    );

    const text =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text || "";

    console.log("Gemini response received");

    res.json({
      result: text.trim()
    });

  } catch (err) {
    console.error("Gemini Generate Error:");
    console.error(err.response?.data || err.message);

    res.status(500).json(
      err.response?.data || { error: err.message }
    );
  }
});
app.get("/*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../frontend/dist/index.html")
  );
});


/* ---------------------------
   Start Server
---------------------------- */
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
