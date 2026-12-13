'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { localizeHref, type Locale } from '@/lib/i18n';
import { ARKETIP_TEXT } from './arketip.i18n';
import {
  IDS, TRIPLES, decodeResult, encodeResult, leaders, ranking, scoreAnswers, toPercents,
  type Answer, type ArchetypeId, type Result,
} from './arketip';
import { IMG, SPOT, Scene, spotOf } from './Scene';
import s from './arketip.module.css';

/* 9 Arketip testi: /projeler/9-arketip (TR) ve /en/projects/9-arketip (EN) aynı bileşeni çizer.
   Tek fikir: atölye sahnesi. Test boyunca ışıklar kapalıdır (oran görünmez ki cevabı etkilemesin);
   sonuçta herkesin ışığı kendi payı kadar yanar, baskın karakter öne gelir. */

type Phase = 'intro' | 'quiz' | 'result';

function shuffle<T>(list: readonly T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function ArketipTest({ locale }: { locale: Locale }) {
  const t = ARKETIP_TEXT[locale];
  const [phase, setPhase] = useState<Phase>('intro');
  const [hover, setHover] = useState<ArchetypeId | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [order, setOrder] = useState<ArchetypeId[][]>([]);
  const [picks, setPicks] = useState<ArchetypeId[]>([]);
  const [tie, setTie] = useState<ArchetypeId[] | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [note, setNote] = useState('');
  const top = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Paylaşılan bağlantı (#s=...) doğrudan sonucu açar.
  useEffect(() => {
    const read = () => {
      const r = decodeResult(window.location.hash.replace(/^#s=/, ''));
      if (r) {
        setResult(r);
        setPhase('result');
      }
    };
    read();
    window.addEventListener('hashchange', read);
    return () => {
      window.removeEventListener('hashchange', read);
      clearTimeout(timer.current);
    };
  }, []);

  const clearHash = () => window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
  const toTop = () => top.current?.scrollIntoView({ block: 'start' });

  const start = () => {
    clearHash();
    setAnswers([]);
    setPicks([]);
    setTie(null);
    setResult(null);
    setNote('');
    setOrder(TRIPLES.map((x) => shuffle(x)));
    setPhase('quiz');
    toTop();
  };

  const quit = () => {
    clearTimeout(timer.current);
    setPhase('intro');
    toTop();
  };

  const finish = useCallback((all: Answer[], main: ArchetypeId) => {
    const r = { main, scores: scoreAnswers(all) };
    window.history.replaceState(window.history.state, '', `#s=${encodeResult(r)}`);
    setResult(r);
    setTie(null);
    setPhase('result');
    top.current?.scrollIntoView({ block: 'start' });
  }, []);

  const n = answers.length;
  const options = tie ?? order[n] ?? [];

  const pick = useCallback(
    (id: ArchetypeId) => {
      if (tie) return finish(answers, id);
      if (picks.length === 2) return; // geçiş sürüyor
      if (picks[0] === id) return setPicks([]); // ilk seçimi geri al
      const next = [...picks, id];
      setPicks(next);
      if (next.length < 2) return;
      const all = [...answers, [next[0], next[1]] as Answer];
      // İkinci seçimin işareti görünsün diye kısa bir an beklenir.
      timer.current = setTimeout(() => {
        setPicks([]);
        setAnswers(all);
        if (all.length < TRIPLES.length) return;
        const lead = leaders(all);
        if (lead.length === 1) finish(all, lead[0]);
        else setTie(lead);
      }, 320);
    },
    [answers, finish, picks, tie],
  );

  const goBack = useCallback(() => {
    clearTimeout(timer.current);
    setTie(null);
    if (picks.length) setPicks([]);
    else setAnswers((a) => a.slice(0, -1));
  }, [picks.length]);

  // 1-3 seçer, Backspace geri alır (bir metin alanına yazılırken değil).
  useEffect(() => {
    if (phase !== 'quiz') return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      const id = options[Number(e.key) - 1];
      if (id) pick(id);
      else if (e.key === 'Backspace') goBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goBack, options, phase, pick]);

  // Soru ya da aşama değişince başlık odaklanır: ekran okuyucu yeni metni okur.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus({ preventScroll: true });
  }, [phase, n, tie]);

  const share = async () => {
    if (!result) return;
    const url = window.location.href;
    const text = t.shareText(t.people[result.main].name);
    try {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) return await navigator.share({ text, url });
      await navigator.clipboard.writeText(`${text} ${url}`);
      setNote(t.copied);
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setNote(t.copyFail);
    }
  };

  const max = result ? Math.max(...IDS.map((id) => result.scores[id])) : 1;
  const shares = result
    ? (Object.fromEntries(IDS.map((id) => [id, id === result.main ? 1 : 0.9 * (result.scores[id] / max) ** 1.5])) as Record<ArchetypeId, number>)
    : {};
  const pct = result ? toPercents(result.scores) : null;
  const ranked = result ? ranking(result) : [];
  const tiedNames = result ? ranked.slice(1).filter((id) => result.scores[id] === max).map((id) => t.people[id].name) : [];
  const me = result ? t.people[result.main] : null;

  const scene =
    phase === 'result' && result
      ? { light: shares, base: 0.1, focus: result.main, zoom: 1.4 }
      : phase === 'quiz'
        ? { light: {}, base: 0.1, focus: 'strategist' as const }
        : { light: hover ? { [hover]: 1 } : {}, base: hover ? 0.25 : 1, focus: 'strategist' as const };

  return (
    <div className={s.page} ref={top}>
      <section className={s.stage} data-phase={phase} data-side={result && spotOf(result.main).x < 40 ? 'right' : 'left'}>
        <Scene {...scene} />
        <div className={s.shade} aria-hidden />

        {phase === 'intro' && (
          <>
            <div className={s.intro}>
              <Link href={localizeHref('/projeler', locale)} className={s.crumb}>{t.back2}</Link>
              <h1 ref={heading} tabIndex={-1} className={s.title}>{t.title}</h1>
              <p className={s.lead}>{t.lead}</p>
              <button type="button" className={s.cta} onClick={start}>{t.start}</button>
            </div>
            {/* Sahnedeki kişiler: üstüne gelince yalnız onun ışığı yanar. Aynı bilgi aşağıdaki listede de var. */}
            <div className={s.spots} aria-hidden>
              {SPOT.map((p) => (
                <span
                  key={p.id}
                  className={s.spot}
                  data-on={hover === p.id}
                  style={{ left: `${p.x}%`, width: `${p.r * 1.35}%` }}
                  onMouseEnter={() => setHover(p.id)}
                  onMouseLeave={() => setHover(null)}
                >
                  <b>{t.people[p.id].name}</b>
                </span>
              ))}
            </div>
          </>
        )}

        {phase === 'quiz' && options.length > 0 && (
          <div className={s.quiz}>
            <div className={s.bar}>
              <span>{t.progress(Math.min(n + 1, TRIPLES.length), TRIPLES.length)}</span>
              <div className={s.ticks} aria-hidden>
                {TRIPLES.map((_, i) => <i key={i} data-done={i < n} data-now={i === n} />)}
              </div>
              <button type="button" className={s.quiet} onClick={quit}>{t.quit}</button>
            </div>
            <div className={s.ask}>
              <h1 ref={heading} tabIndex={-1} className={s.question}>{tie ? t.tieQ : t.questions[n].q}</h1>
              <p className={s.hint} aria-live="polite">{tie ? t.tieHint : picks.length ? t.pickSecond : t.pickFirst}</p>
            </div>
            <div className={s.options} data-waiting={!tie && picks.length === 1} key={tie ? 'tie' : n}>
              {options.map((id) => {
                const at = picks.indexOf(id);
                return (
                  <button key={id} type="button" className={s.option} aria-pressed={at >= 0} data-rank={at + 1} onClick={() => pick(id)}>
                    <span>{tie ? t.people[id].line : t.questions[n].o[id]}</span>
                    <em aria-hidden>{at >= 0 ? at + 1 : tie ? '' : Math.min(picks.length + 1, 2)}</em>
                  </button>
                );
              })}
            </div>
            <button type="button" className={s.quiet} onClick={goBack} disabled={n === 0 && picks.length === 0}>{t.back}</button>
          </div>
        )}

        {phase === 'result' && result && me && pct && (
          <div className={s.result}>
            <h1 ref={heading} tabIndex={-1} className={s.name}>
              <small>{t.resultPre}</small>
              {me.name}
              <span>{[me.alt, t.pct(pct[result.main])].filter(Boolean).join(', ')}</span>
            </h1>
            <p className={s.lead}>{me.about}</p>
            <p className={s.next}>
              {tiedNames.length ? t.tiedWith(new Intl.ListFormat(locale).format(tiedNames)) : t.second(t.people[ranked[1]].name, t.pct(pct[ranked[1]]))}
            </p>
            <div className={s.actions}>
              <button type="button" className={s.cta} onClick={share}>{t.share}</button>
              <button type="button" className={s.ghost} onClick={start}>{t.again}</button>
            </div>
            <p className={s.note} role="status">{note}</p>
          </div>
        )}
      </section>

      {phase === 'result' && result && me && pct && (
        <>
          <section className={s.section}>
            <dl className={s.facts}>
              <div><dt>{t.strength}</dt><dd>{me.strength}</dd></div>
              <div><dt>{t.blind}</dt><dd>{me.blind}</dd></div>
              <div><dt>{t.partner}: {t.people[me.partner].name}</dt><dd>{me.partnerWhy}</dd></div>
            </dl>
          </section>
          <section className={s.section} aria-labelledby="oranlar">
            <h2 id="oranlar" className={s.h2}>{t.ratios}</h2>
            <p className={s.sub}>{t.ratiosLead}</p>
            <div className={s.wide} aria-hidden>
              <Scene light={shares} base={0.08} focus="strategist" />
              {SPOT.map((p) => (
                <span key={p.id} className={s.share} data-main={p.id === result.main} style={{ left: `${p.x}%`, top: `${p.y - 10}%` }}>
                  {t.pct(pct[p.id])}
                </span>
              ))}
            </div>
            <ol className={s.bars}>
              {ranked.map((id) => (
                <li key={id} data-main={id === result.main}>
                  <img src={`${IMG}/${id}.webp`} alt="" width={56} height={70} loading="lazy" />
                  <div>
                    <p><strong>{t.people[id].name}</strong>{t.people[id].alt && <span>{t.people[id].alt}</span>}<b>{t.pct(pct[id])}</b></p>
                    <div className={s.track}><i style={{ width: `${(result.scores[id] / max) * 100}%` }} /></div>
                    <p className={s.small}>{t.people[id].line}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      {phase === 'intro' && (
        <section className={s.section} aria-labelledby="kisiler">
          <h2 id="kisiler" className={s.h2}>{t.meet}</h2>
          <p className={s.sub}>{t.meetLead}</p>
          <ul className={s.people}>
            {SPOT.map(({ id }) => (
              <li key={id}>
                <img src={`${IMG}/${id}.webp`} alt="" width={560} height={700} loading="lazy" decoding="async" />
                <h3>{t.people[id].name}{t.people[id].alt && <span>{t.people[id].alt}</span>}</h3>
                <p>{t.people[id].line}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {phase !== 'quiz' && (
        <section className={`${s.section} ${s.how}`} aria-labelledby="nasil">
          <h2 id="nasil" className={s.h2}>{t.how}</h2>
          <div>
            {t.howBody.map((p) => <p key={p}>{p}</p>)}
            <p className={s.small}>{t.sources}</p>
            <p><Link href={localizeHref('/9-arketip', locale)}>{t.concept}</Link></p>
          </div>
        </section>
      )}
    </div>
  );
}
