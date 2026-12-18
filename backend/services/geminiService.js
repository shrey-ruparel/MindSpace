// Gemini chat via the REST API. Google retires model ids and free keys hit
// per-model quotas, so we try a short list of models and move on when one is
// retired, overloaded or slow. A bad key fails immediately.
const axios = require('axios');

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent';
const DEFAULT_MODELS = ['gemini-3.8-flash', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-flash-latest'];
const RETRYABLE = ['404', '429', '500', '503', 'not found', 'no longer available', 'high demand', 'overloaded', 'unavailable', 'timeout'];

function modelList() {
    const preferred = process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : [];
    return [...new Set([...preferred, ...DEFAULT_MODELS])].slice(0, 4);
}

async function callModel(apiKey, model, systemPrompt, userText, maxTokens) {
    try {
        const { data } = await axios.post(
            ENDPOINT.replace('{model}', model),
            {
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: 'user', parts: [{ text: userText }] }],
                generationConfig: { maxOutputTokens: maxTokens },
            },
            { headers: { 'x-goog-api-key': apiKey }, timeout: 20000 },
        );
        const parts = data?.candidates?.[0]?.content?.parts || [];
        return parts.map(p => p.text || '').join('').trim();
    } catch (error) {
        const status = error.response?.status || error.code || '';
        const message = error.response?.data?.error?.message || error.message;
        throw new Error(`${status} ${message}`);
    }
}

async function generateReply(systemPrompt, userText, { maxTokens = 600 } = {}) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
    const models = modelList();
    for (let i = 0; i < models.length; i++) {
        try {
            return await callModel(apiKey, models[i], systemPrompt, userText, maxTokens);
        } catch (error) {
            const text = error.message.toLowerCase();
            const retryable = RETRYABLE.some(marker => text.includes(marker)) || text.includes('econnaborted');
            if (!retryable || i === models.length - 1) throw error;
            console.warn(`Gemini model ${models[i]} failed, trying next: ${error.message}`);
        }
    }
    return '';
}

module.exports = { generateReply };
