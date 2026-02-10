const { GoogleGenerativeAI } = require('@google/generative-ai');
const mathUtils = require('../utils/mathUtils');
require('dotenv').config();

const CHITKARA_EMAIL = process.env.CHITKARA_EMAIL || "YOUR_CHITKARA_EMAIL_HERE";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Initialize Gemini
let genAI;
let model;
if (GEMINI_API_KEY) {
    try {
        genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        // Use gemini-2.5-flash as discovered available
        model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    } catch (e) {
        console.error("Failed to initialize Gemini:", e);
    }
}

const handleBfhlPost = async (req, res) => {
    try {
        const body = req.body;
        let responseData = null;
        let keyProcessed = null;

        // Input Validation & Processing
        if (body.hasOwnProperty('fibonacci')) {
            keyProcessed = 'fibonacci';
            if (typeof body.fibonacci !== 'number' || body.fibonacci < 0) {
                return res.status(400).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "Invalid input for fibonacci. Must be a non-negative number."
                });
            }
            responseData = mathUtils.getFibonacci(body.fibonacci);
        } else if (body.hasOwnProperty('prime')) {
            keyProcessed = 'prime';
            if (!Array.isArray(body.prime)) {
                return res.status(400).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "Invalid input for prime. Must be an array of integers."
                });
            }
            responseData = mathUtils.getPrimes(body.prime);
        } else if (body.hasOwnProperty('lcm')) {
            keyProcessed = 'lcm';
            if (!Array.isArray(body.lcm)) {
                return res.status(400).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "Invalid input for lcm. Must be an array of integers."
                });
            }
            responseData = mathUtils.getLCM(body.lcm);
        } else if (body.hasOwnProperty('hcf')) {
            keyProcessed = 'hcf';
            if (!Array.isArray(body.hcf)) {
                return res.status(400).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "Invalid input for hcf. Must be an array of integers."
                });
            }
            responseData = mathUtils.getHCF(body.hcf);
        } else if (body.hasOwnProperty('AI')) {
            keyProcessed = 'AI';
            if (!model) {
                return res.status(503).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "AI Service Unavailable. API Key missing or invalid."
                });
            }
            try {
                const prompt = `Answer the following question in a single word: ${body.AI}`;
                const result = await model.generateContent(prompt);
                const response = await result.response;
                responseData = response.text().trim();
            } catch (aiError) {
                console.error("AI Error:", aiError);
                return res.status(500).json({
                    "is_success": false,
                    "official_email": CHITKARA_EMAIL,
                    "error": "Failed to generate AI response."
                });
            }
        } else {
            return res.status(400).json({
                "is_success": false,
                "official_email": CHITKARA_EMAIL,
                "error": "Invalid request. Must contain one of: fibonacci, prime, lcm, hcf, AI."
            });
        }

        res.json({
            "is_success": true,
            "official_email": CHITKARA_EMAIL,
            "data": responseData
        });

    } catch (error) {
        console.error("Controller Error:", error);
        res.status(500).json({
            "is_success": false,
            "official_email": CHITKARA_EMAIL,
            "error": "Internal Server Error"
        });
    }
};

const handleHealthGet = (req, res) => {
    res.json({
        "is_success": true,
        "official_email": CHITKARA_EMAIL
    });
};

module.exports = {
    handleBfhlPost,
    handleHealthGet
};
