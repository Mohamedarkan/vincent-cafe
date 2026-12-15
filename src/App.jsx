import React, { useState, useEffect, useCallback } from 'react';
import { VINCENT_CONTENT } from './data/vincentData';
import { jazzEngine } from './utils/jazzEngine';
import EntranceSequence from './components/EntranceSequence';
import CafeSanctuaryRoom from './components/CafeSanctuaryRoom';
import SanctuaryModal from './components/SanctuaryModal';

export default function App() {
  const [lang, setLang] = useState('en'); // 'en' | 'ar'
  const [theme, setTheme] = useState('day'); // 'day' | 'night'
  const [hasEntered, setHasEntered] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'art' | 'pottery' | 'cafe' | 'vangogh' | 'location' | null
  const [isJazzPlaying, setIsJazzPlaying] = useState(false);

  const copy = VINCENT_CONTENT[lang];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', copy.dir);
  }, [theme, lang, copy.dir]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'day' ? 'night' : 'day'));
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleToggleJazz = useCallback(async () => {
    const playing = await jazzEngine.toggle();
    setIsJazzPlaying(playing);
  }, []);

  return (
    <div className={`vincent-world-root lang-${lang}`} data-theme={theme}>
      {/* Semantic accessible & Googlebot-indexed bilingual identity landmark (zero visual clutter) */}
      <section className="sr-seo-landmark" aria-label="Vincent Cafe — عالم فنسنت">
        <h1>
          Vincent Cafe — عالم فنسنت | مقهى ومرسم فنسنت (فنست · فينسينت · فنسيت · فينسنت · فان غوخ · فان كوخ · Van Gogh · Van Goh) في بعقوبة
        </h1>
        <p>
          عالم فنسنت (Vincent Cafe / Vincent World / vincent._cafe) — مقهى ومرسم فني في بعقوبة، ديالى، شارع الطابو خلف مول الساعة.
          كوفي فنسنت، كوفي فنست، فينسينت كافيه، فنسيت، مقهى فان غوخ وفان كوخ للرسم على الكانفاس، صناعة وتلوين الفخار، القهوة المختصة V60، الحلويات، وموسيقى الجاز.
        </p>
      </section>

      {/* Subtle tactile fine-art paper / canvas grain overlay */}
      <div className="canvas-paper-grain" aria-hidden="true" />

      {/* Cafe room stays live underneath so the parting impasto paint vortex reveals it seamlessly! */}
      <CafeSanctuaryRoom
        copy={copy}
        lang={lang}
        theme={theme}
        isJazzPlaying={isJazzPlaying}
        onToggleJazz={handleToggleJazz}
        onToggleTheme={handleToggleTheme}
        onToggleLang={handleToggleLang}
        onOpenModal={(modalId) => setActiveModal(modalId)}
      />

      {!hasEntered && (
        <EntranceSequence
          copy={copy}
          onFinish={() => setHasEntered(true)}
        />
      )}

      <SanctuaryModal
        activeModal={activeModal}
        copy={copy}
        links={VINCENT_CONTENT.links}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
