const Screening = require('../models/Screening');
const { scoreScreening } = require('../services/screeningService');

const submit = (type) => async (req, res) => {
    try {
        const result = scoreScreening(type, req.body.answers);
        await new Screening({ user_id: req.user.id, type, score: result.score }).save();
        res.status(201).json(result);
    } catch (err) {
        if (err.status === 400) return res.status(400).json({ msg: err.message });
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.submitPhq9 = submit('phq9');
exports.submitGad7 = submit('gad7');

exports.getUserScreenings = async (req, res) => {
    try {
        const screenings = await Screening.find({ user_id: req.user.id }).sort({ timestamp: -1 });
        res.json(screenings);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
