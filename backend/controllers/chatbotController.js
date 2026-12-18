const ChatbotLog = require('../models/ChatbotLog');
const { encrypt } = require('../utils/encryptionUtils');
const { generateReply } = require('../services/geminiService');
const { moderatePost } = require('../services/moderationService');

const SYSTEM_PROMPT = `You are MindSpace, a warm, supportive wellbeing assistant for college students.
Respond with empathy and without judgement. Help with anxiety, low mood, burnout, academic stress,
sleep problems and loneliness using practical, evidence-based coping strategies (breathing, grounding,
sleep hygiene, breaking tasks down, reaching out to people). Keep replies short and friendly.
You are not a therapist and must not diagnose. Encourage booking a counsellor on MindSpace for ongoing
or severe difficulties. If someone mentions suicide, self-harm or being in danger, respond with care and
urge them to contact emergency services (112 in India) or the Tele-MANAS helpline 14416 right now.`;

const CRISIS_FOOTER = '\n\nIf you are in danger or thinking about harming yourself, please call 112 or the Tele-MANAS helpline 14416 (free, 24x7) right now. You can also use the Emergency button in MindSpace.';

exports.chatbotQuery = async (req, res) => {
    const query = (req.body.query || '').trim();
    if (!query) return res.status(400).json({ message: 'Please type a message.' });
    if (query.length > 2000) return res.status(400).json({ message: 'Message is too long.' });

    try {
        let text = await generateReply(SYSTEM_PROMPT, query);
        if (!text) text = "I'm here with you. Could you tell me a little more about what's on your mind?";
        if (moderatePost(query).reason === 'crisis' && !text.includes('14416')) text += CRISIS_FOOTER;

        const q = encrypt(query);
        const r = encrypt(text);
        await new ChatbotLog({
            userId: req.user.id,
            encryptedQuery: q.encryptedData,
            iv: q.iv,
            encryptedResponse: r.encryptedData,
            responseIv: r.iv,
        }).save();

        res.status(200).json({ response: text });
    } catch (error) {
        console.error('Chatbot error:', error.message);
        const crisis = moderatePost(query).reason === 'crisis';
        res.status(503).json({
            message: crisis
                ? 'The assistant is unavailable right now. If you are in danger, please call 112 or Tele-MANAS 14416 immediately.'
                : 'The assistant is busy right now. Please try again in a moment.',
        });
    }
};
