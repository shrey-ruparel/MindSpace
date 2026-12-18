import React from 'react';

const helplines = [
  { name: 'Tele-MANAS (mental health, 24x7)', number: '14416' },
  { name: 'Emergency services', number: '112' },
];

const Footer: React.FC = () => (
  <footer className="mt-10 border-t border-stone-200 bg-stone-100 px-4 py-14 sm:px-6 lg:px-8">
    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr]">
      <div>
        <div className="mb-3 flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-sage-600 font-serif text-lg leading-none text-paper">m</span>
          <span className="font-serif text-2xl text-ink">mindspace</span>
        </div>
        <p className="max-w-sm leading-relaxed text-stone-600">
          A student project to make asking for help feel a little more ordinary. MindSpace supports you
          alongside professional care; it doesn't replace it.
        </p>
      </div>
      <div>
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-stone-500">If you need someone now</h3>
        <ul className="space-y-3">
          {helplines.map(h => (
            <li key={h.number} className="flex items-baseline justify-between gap-4 border-b border-stone-200 pb-3">
              <span className="text-stone-700">{h.name}</span>
              <a href={`tel:${h.number.replace(/-/g, '')}`} className="font-serif text-lg text-ink hover:text-sage-700">{h.number}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <p className="mx-auto mt-10 max-w-6xl text-sm text-stone-500">© {new Date().getFullYear()} MindSpace</p>
  </footer>
);

export default Footer;
