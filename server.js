const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json()); // Allows the server to understand JSON data

// Initialize Google AI with the hidden key from the .env file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// This creates a secure route for your React app to use
app.post('/api/chat', async (req, res) => {
  try {
    const { history, captured, systemInstruction } = req.body;

    // Call Gemini from the server (Your key is safe here!)
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      systemInstruction: systemInstruction,
      contents: [
        ...history,
        { role: "user", parts: [{ text: captured }] }
      ]
    });

    // Send the AI's answer back to your React app
    res.json({ reply: response.text });
    
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ error: "Failed to generate response." });
  }
});

// Start the server on port 5000
const PORT = 5000;
app.listen(PORT, () => console.log(`Secure backend running on http://localhost:${PORT}`));