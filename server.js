const express = require("express");
const fetch = require("node-fetch"); // Assuming you're using CommonJS and have downgraded node-fetch to v2
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const HUGGING_FACE_API_KEY = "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";  // Add your Hugging Face API key here

app.post("/chat", async (req, res) => {
    const userMessage = req.body.message;

    try {
        const response = await fetch("https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${HUGGING_FACE_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                inputs: userMessage,
            }),
        });

        const result = await response.json();
        console.log("API response:", result);  // Log the API response for debugging

        // Extract the bot's reply
        const botReply = result[0]?.generated_text || "Sorry, I couldn't generate a response.";
        res.json({ reply: botReply });
    } catch (error) {
        console.error("Error connecting to Hugging Face API:", error);
        res.status(500).json({ error: "Error connecting to Hugging Face API" });
    }
});

// Start the server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
