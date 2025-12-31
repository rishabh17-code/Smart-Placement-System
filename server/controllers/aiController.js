const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.analyzeResume = async (req, res) => {
  try {
    // PDF ki jagah seedha text lenge body se
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ msg: "Please provide both resume text and job description" });
    }

    // Model Selection (Jo aapki list mein working tha)
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      Analyze this Resume against the Job Description.
      Resume: ${resumeText}
      JD: ${jobDescription}
      Output strictly in JSON:
      {
        "score": number,
        "missingSkills": [],
        "feedback": "string",
        "recommendation": "string"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    const cleanJson = text.replace(/```json|```/g, "").trim();
    res.json(JSON.parse(cleanJson));

  } catch (err) {
    console.error("AI Error:", err.message);
    res.status(500).json({ error: "AI failed", message: err.message });
  }
};