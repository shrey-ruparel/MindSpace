// Standard PHQ-9 (depression) and GAD-7 (anxiety) scoring.
// Each answer is 0-3 ("not at all" .. "nearly every day").

const BANDS = {
    phq9: { items: 9, bands: [[20, 'severe'], [15, 'moderately severe'], [10, 'moderate'], [5, 'mild'], [0, 'minimal']] },
    gad7: { items: 7, bands: [[15, 'severe'], [10, 'moderate'], [5, 'mild'], [0, 'minimal']] },
};

function scoreScreening(type, answers) {
    const spec = BANDS[type];
    if (!spec) throw new Error(`Unknown screening type: ${type}`);
    if (!Array.isArray(answers) || answers.length !== spec.items) {
        const err = new Error(`${type.toUpperCase()} needs exactly ${spec.items} answers`);
        err.status = 400;
        throw err;
    }
    const values = answers.map(Number);
    if (values.some(v => !Number.isInteger(v) || v < 0 || v > 3)) {
        const err = new Error('Each answer must be a whole number from 0 to 3');
        err.status = 400;
        throw err;
    }
    const score = values.reduce((sum, v) => sum + v, 0);
    const severity = spec.bands.find(([min]) => score >= min)[1];
    // PHQ-9 item 9 asks about thoughts of self-harm: any non-zero answer needs follow-up.
    const selfHarmRisk = type === 'phq9' && values[8] > 0;
    return { score, severity, selfHarmRisk };
}

module.exports = { scoreScreening };
