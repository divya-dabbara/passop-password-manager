const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const router = express.Router();

const Groq = require("groq-sdk");
const { start } = require('repl');

console.log("GROQ KEY LOADED:", !!process.env.GROQ_API_KEY);

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

router.post('/analyze-password', async (req, res) => {
    const { password } = req.body;

    console.log("➡️ /analyze-password route hit");
    console.log("➡️ Password received:", password);

    if (!password) {
        return res.status(400).json({ error: "Password is required" });
    }

    try {
        const prompt = `
Return ONLY valid JSON.

{
  "strength": "Weak" | "Medium" | "Strong",
  "issues": ["reason 1", "reason 2"],
  "suggestion": "Clear advice"
}

Analyze this password: "${password}"
`;

        console.log("🔥 REAL AI CALL STARTED");


        const completion = await groq.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3,
        });

        const text = completion.choices[0].message.content;

        console.log("✅ AI RESPONSE RECEIVED:");
        console.log(text);


        // Safe JSON extraction
        const jsonStart = text.indexOf("{");
        const jsonEnd = text.lastIndexOf("}");
        const parsed = JSON.parse(text.slice(jsonStart, jsonEnd + 1));

        res.json(parsed);

    } catch (error) {
        console.error("AI Error:", error.message);
        console.log("🟡 FALLBACK RESPONSE SENT");

        const pwd = password;

        let strength = "Weak";
        let issues = [];
        let suggestion = "";

        if (pwd.length < 6) {
            strength = "Weak";
            issues.push("Password is too short");
            suggestion = "Use at least 12 characters with symbols, numbers, and uppercase letters.";
        }
        else if (
            pwd.length >= 6 &&
            pwd.match(/[A-Z]/) &&
            pwd.match(/[0-9]/) &&
            pwd.match(/[^A-Za-z0-9]/)
        ) {
            strength = "Strong";
            suggestion = "Great password! It has a good mix of characters.";
        }
        else {
            strength = "Medium";
            issues.push("Missing special characters or uppercase letters");
            suggestion = "Add symbols, numbers, and uppercase letters to improve strength.";
        }

        return res.json({
            strength,
            issues,
            suggestion,
        });
    }

});

module.exports = router;
