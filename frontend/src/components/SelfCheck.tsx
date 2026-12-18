import { useEffect, useState } from 'react';
import api from '../services/api';

// Standard PHQ-9 and GAD-7 items (both are free to use). Answers are 0-3.
const QUESTIONNAIRES = {
  phq9: {
    name: 'Mood (PHQ-9)',
    intro: 'Over the last 2 weeks, how often have you been bothered by any of the following?',
    max: 27,
    items: [
      'Little interest or pleasure in doing things',
      'Feeling down, depressed, or hopeless',
      'Trouble falling or staying asleep, or sleeping too much',
      'Feeling tired or having little energy',
      'Poor appetite or overeating',
      'Feeling bad about yourself, or that you are a failure or have let yourself or your family down',
      'Trouble concentrating on things, such as reading or watching videos',
      'Moving or speaking so slowly that other people could have noticed, or being so fidgety or restless that you have been moving around a lot more than usual',
      'Thoughts that you would be better off dead, or of hurting yourself in some way',
    ],
  },
  gad7: {
    name: 'Anxiety (GAD-7)',
    intro: 'Over the last 2 weeks, how often have you been bothered by the following problems?',
    max: 21,
    items: [
      'Feeling nervous, anxious, or on edge',
      'Not being able to stop or control worrying',
      'Worrying too much about different things',
      'Trouble relaxing',
      'Being so restless that it is hard to sit still',
      'Becoming easily annoyed or irritable',
      'Feeling afraid, as if something awful might happen',
    ],
  },
} as const;

type Kind = keyof typeof QUESTIONNAIRES;
const OPTIONS = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'];

const GUIDANCE: Record<string, string> = {
  minimal: "Your answers suggest you're doing alright at the moment. Keep doing what helps.",
  mild: 'Some things are weighing on you. Small routines like sleep, movement and talking to someone can make a real difference.',
  moderate: "This is worth taking seriously. A conversation with a counsellor could really help, and it's free here.",
  'moderately severe': 'You seem to be carrying a lot right now. Please consider booking a counsellor session soon.',
  severe: "You're going through something heavy. Please reach out to a counsellor or a helpline today. You deserve support.",
};

interface Result { score: number; severity: string; selfHarmRisk?: boolean }
interface HistoryItem { _id: string; type: Kind; score: number; timestamp: string }

interface Props {
  addNotification: (message: string, type?: 'info' | 'success' | 'error') => void;
  onBookSession: () => void;
}

const SelfCheck: React.FC<Props> = ({ addNotification, onBookSession }) => {
  const [kind, setKind] = useState<Kind>('phq9');
  const [answers, setAnswers] = useState<(number | null)[]>(Array(9).fill(null));
  const [result, setResult] = useState<Result | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const q = QUESTIONNAIRES[kind];

  const loadHistory = () => api.get<HistoryItem[]>('/screenings/me').then(r => setHistory(r.data)).catch(() => {});
  useEffect(() => { loadHistory(); }, []);

  const switchTo = (k: Kind) => {
    setKind(k);
    setAnswers(Array(QUESTIONNAIRES[k].items.length).fill(null));
    setResult(null);
  };

  const submit = async () => {
    if (answers.some(a => a === null)) {
      addNotification('Please answer every question.', 'info');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post<Result>(`/screenings/${kind}`, { answers });
      setResult(res.data);
      loadHistory();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      addNotification('Could not save your answers. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-paper min-h-screen">
      <div className="max-w-3xl mx-auto">
        <p className="text-sm font-medium text-clay-600 mb-3">Self-check</p>
        <h1 className="font-serif text-4xl md:text-5xl text-ink mb-4">How have the last two weeks been?</h1>
        <p className="text-stone-600 leading-relaxed mb-8 max-w-2xl">
          These are the same short questionnaires counsellors use. They're not a diagnosis, just a way to notice
          patterns. Only you and your counsellor can see your results.
        </p>

        <div className="inline-flex rounded-full border border-stone-200 bg-white p-1 mb-10">
          {(Object.keys(QUESTIONNAIRES) as Kind[]).map(k => (
            <button
              key={k}
              onClick={() => switchTo(k)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${kind === k ? 'bg-ink text-paper' : 'text-stone-600 hover:text-ink'}`}
            >
              {QUESTIONNAIRES[k].name}
            </button>
          ))}
        </div>

        {result && (
          <div className="mb-10 rounded-3xl border border-stone-200 bg-white p-7 shadow-soft">
            <div className="flex items-baseline gap-3 mb-2">
              <span className="font-serif text-5xl text-ink">{result.score}</span>
              <span className="text-stone-500">/ {q.max}</span>
              <span className="ml-auto rounded-full bg-sage-100 px-3 py-1 text-sm font-medium capitalize text-sage-800">{result.severity}</span>
            </div>
            <p className="text-stone-700 leading-relaxed mb-5">{GUIDANCE[result.severity]}</p>
            {result.selfHarmRisk && (
              <div className="mb-5 rounded-2xl bg-clay-50 border border-clay-200 p-4 text-clay-800">
                You mentioned thoughts of hurting yourself. Please talk to someone today: call <a className="font-semibold underline" href="tel:14416">Tele-MANAS 14416</a> (free, 24x7)
                or <a className="font-semibold underline" href="tel:112">112</a> if you're in danger.
              </div>
            )}
            <button onClick={onBookSession} className="rounded-full bg-ink px-6 py-3 font-medium text-paper hover:bg-sage-700">
              Book a counsellor session
            </button>
          </div>
        )}

        <p className="text-stone-700 mb-6">{q.intro}</p>
        <ol className="space-y-6">
          {q.items.map((item, i) => (
            <li key={item} className="border-b border-stone-200 pb-6">
              <p className="text-ink mb-3"><span className="font-serif text-clay-500 mr-2">{i + 1}.</span>{item}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {OPTIONS.map((label, value) => (
                  <button
                    key={label}
                    onClick={() => setAnswers(a => a.map((v, j) => (j === i ? value : v)))}
                    className={`rounded-xl border px-3 py-2 text-sm transition-colors ${
                      answers[i] === value ? 'border-sage-600 bg-sage-600 text-paper' : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ol>

        <button
          onClick={submit}
          disabled={submitting}
          className="mt-8 rounded-full bg-ink px-8 py-3.5 font-medium text-paper hover:bg-sage-700 disabled:opacity-50"
        >
          {submitting ? 'Saving…' : 'See my result'}
        </button>

        {history.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-ink mb-4">Your past check-ins</h2>
            <ul className="divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
              {history.slice(0, 8).map(h => (
                <li key={h._id} className="flex items-center justify-between px-5 py-3 text-sm">
                  <span className="text-stone-600">{new Date(h.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  <span className="text-stone-700">{QUESTIONNAIRES[h.type]?.name ?? h.type}</span>
                  <span className="font-medium text-ink">{h.score}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelfCheck;
