import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';

interface HeroProps {
  setActiveSection: (section: string) => void;
  isAuthenticated: boolean;
  setShowAuthModal: (show: boolean) => void;
  user: any;
}

// A small, real check-in: pick how you feel, get one honest next step.
const moods = [
  { label: 'Rough', face: '😞', note: "That's okay. Talking it through with a counsellor can lighten the load.", cta: 'Book a session', section: 'appointments' },
  { label: 'Low', face: '😕', note: 'Low days happen. A short grounding exercise in Resources may help right now.', cta: 'Open resources', section: 'resources' },
  { label: 'Okay', face: '😐', note: "Steady is good. Want to jot down what's on your mind with the assistant?", cta: 'Start a chat', section: 'chat' },
  { label: 'Good', face: '🙂', note: 'Nice. A two-minute self-check is a good way to notice how the past fortnight has really been.', cta: 'Take a self-check', section: 'self-check' },
  { label: 'Great', face: '😄', note: 'Love that. Someone in the forum might need to hear what is working for you.', cta: 'Visit the forum', section: 'forum' },
];

const offerings = [
  { n: '01', title: 'Talk to a counsellor', body: 'Book a confidential video session at a time that works around your classes.', section: 'appointments' },
  { n: '02', title: 'Check in with yourself', body: 'Short PHQ-9 and GAD-7 questionnaires help you notice how you have really been doing.', section: 'self-check' },
  { n: '03', title: 'A forum without judgement', body: 'Post under your name or anonymously. Posts that sound like a crisis are flagged so someone can reach out.', section: 'forum' },
  { n: '04', title: 'Guides that are actually useful', body: 'Sleep, exam stress, loneliness, burnout: practical reads and exercises, not lectures.', section: 'resources' },
];

const Hero: React.FC<HeroProps> = ({ setActiveSection, isAuthenticated, setShowAuthModal, user }) => {
  const [mood, setMood] = useState<number | null>(null);

  const go = (section: string) => {
    if (!isAuthenticated && section !== 'resources') {
      setShowAuthModal(true);
      return;
    }
    if (section === 'appointments' && user?.role === 'counsellor') {
      setActiveSection('counsellor-appointments');
      return;
    }
    setActiveSection(section);
  };

  return (
    <div className="pt-16 min-h-screen bg-paper">
      <section className="px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="text-sm font-medium tracking-wide text-clay-600 mb-5">
              MindSpace · for college students
            </p>
            <h1 className="font-serif text-[2.6rem] leading-[1.08] md:text-6xl text-ink mb-6">
              Exams, deadlines, <em className="text-sage-600">2&nbsp;a.m.&nbsp;thoughts.</em>
              <br />
              You don't have to carry them alone.
            </h1>
            <p className="text-lg text-stone-600 max-w-xl leading-relaxed mb-9">
              A quiet place to check in with yourself, talk to a counsellor, and hear from
              students going through the same things. Free, private, and here when you need it.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                onClick={() => (isAuthenticated ? go('appointments') : setShowAuthModal(true))}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-medium text-paper hover:bg-sage-700 transition-colors"
              >
                {isAuthenticated ? 'Book a session' : 'Create a free account'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveSection('resources')}
                className="font-medium text-ink underline decoration-clay-400 decoration-2 underline-offset-4 hover:text-clay-600"
              >
                Browse self-help resources
              </button>
            </div>
          </motion.div>

          {/* Check-in card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-sage-100" aria-hidden />
            <div className="relative rounded-[1.75rem] border border-stone-200 bg-white p-7 shadow-soft">
              <p className="font-serif text-2xl text-ink mb-1">How are you, honestly?</p>
              <p className="text-sm text-stone-500 mb-6">A ten-second check-in. Nothing is saved.</p>
              <div className="grid grid-cols-5 gap-2 mb-6">
                {moods.map((m, i) => (
                  <button
                    key={m.label}
                    onClick={() => setMood(i)}
                    className={`flex flex-col items-center gap-1 rounded-2xl border py-3 transition-colors ${
                      mood === i ? 'border-sage-500 bg-sage-50' : 'border-stone-200 hover:border-stone-300'
                    }`}
                    aria-pressed={mood === i}
                  >
                    <span className="text-2xl" aria-hidden>{m.face}</span>
                    <span className="text-xs text-stone-600">{m.label}</span>
                  </button>
                ))}
              </div>
              <div className="min-h-[92px] rounded-2xl bg-stone-50 p-4 text-[15px] leading-relaxed text-stone-700">
                {mood === null ? (
                  <span className="text-stone-500">Pick whatever fits. There's no wrong answer.</span>
                ) : (
                  <>
                    <p className="mb-2">{moods[mood].note}</p>
                    <button onClick={() => go(moods[mood].section)} className="inline-flex items-center gap-1 font-medium text-sage-700 hover:text-sage-800">
                      {moods[mood].cta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's here */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto border-t border-stone-200 pt-14">
          <h2 className="font-serif text-3xl text-ink mb-10 max-w-md">What you'll find here</h2>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-10">
            {offerings.map(o => (
              <button key={o.n} onClick={() => go(o.section)} className="group flex gap-5 text-left">
                <span className="font-serif text-lg text-clay-500 pt-0.5">{o.n}</span>
                <span>
                  <span className="block text-xl font-semibold text-ink mb-1.5 group-hover:text-sage-700 transition-colors">{o.title}</span>
                  <span className="block text-stone-600 leading-relaxed">{o.body}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Crisis strip */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-6xl mx-auto rounded-2xl bg-ink px-7 py-6 text-paper flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-lg">
            <span className="font-serif text-xl">Need help right now?</span>{' '}
            <span className="text-stone-300">MindSpace isn't an emergency service.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:14416" className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 font-medium text-ink hover:bg-sage-100">
              <Phone className="w-4 h-4" /> Tele-MANAS 14416
            </a>
            <a href="tel:112" className="inline-flex items-center gap-2 rounded-full border border-stone-500 px-5 py-2.5 font-medium hover:bg-white/10">
              Emergency 112
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
