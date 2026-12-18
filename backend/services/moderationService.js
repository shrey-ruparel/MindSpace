// Lightweight forum moderation (replaces the HuggingFace sentiment service,
// which needed more memory than free hosting allows).
// Flags posts that mention self-harm or crisis so moderators and the
// emergency flow can respond quickly; it never blocks a post on its own.

const CRISIS_PATTERNS = [
    /\b(kill|hurt|harm|cut)(ting)? (my ?self|myself)\b/i,
    /\bsuicid(e|al)\b/i,
    /\bend (my|it all|my life)\b/i,
    /\b(want|wanna|going) to die\b/i,
    /\bno reason to live\b/i,
    /\bbetter off (dead|without me)\b/i,
    /\bself[- ]?harm\b/i,
    /\boverdose\b/i,
];

const ABUSE_PATTERNS = [
    /\b(kill|beat|hurt) (you|him|her|them)\b/i,
    /\byou should die\b/i,
];

function moderatePost(text = '') {
    const crisis = CRISIS_PATTERNS.some(re => re.test(text));
    const abusive = ABUSE_PATTERNS.some(re => re.test(text));
    return {
        flagged: crisis || abusive,
        reason: crisis ? 'crisis' : abusive ? 'abusive' : null,
    };
}

module.exports = { moderatePost };
