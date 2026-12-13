'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { ARKETIP_TEXT } from '@/app/projeler/9-arketip/arketip.i18n';
import type { ArchetypeId } from '@/app/projeler/9-arketip/arketip';
import { SPOT, Scene } from '@/app/projeler/9-arketip/Scene';
import { KAVRAM_TEXT } from './kavram.i18n';
import s from './kavram.module.css';

/** Etkileşimli giriş: seçilen kişi aydınlanır, diğerleri kararır; rolün işi ve eksikliğinde ne aksadığı yazar. */
export function AtolyeHero({ locale }: { locale: Locale }) {
  const t = KAVRAM_TEXT[locale];
  const people = ARKETIP_TEXT[locale].people;
  const [on, setOn] = useState<ArchetypeId | null>(null);
  const toggle = (id: ArchetypeId) => setOn((cur) => (cur === id ? null : id));

  return (
    <section className={s.hero} aria-labelledby="dokuz-arketip">
      <div className={s.copy}>
        <h1 id="dokuz-arketip">{t.heading}</h1>
        <p>{t.lead}</p>
      </div>
      <div className={s.frame}>
        <Scene light={on ? { [on]: 1 } : {}} base={on ? 0.2 : 1} focus={on ?? 'strategist'} />
        {/* Fareyle kişiye doğrudan tıklanabilir; klavye ve ekran okuyucu alttaki düğmeleri kullanır. */}
        <div className={s.hits} aria-hidden>
          {SPOT.map((p) => (
            <span key={p.id} style={{ left: `${p.x}%`, width: `${p.r * 1.35}%` }} onClick={() => toggle(p.id)} />
          ))}
        </div>
      </div>
      <div className={s.panel}>
        <div className={s.names} role="group" aria-label={t.pick}>
          {SPOT.map(({ id }) => (
            <button key={id} type="button" aria-pressed={on === id} onClick={() => toggle(id)}>{people[id].name}</button>
          ))}
        </div>
        <div className={s.missing} aria-live="polite">
          {on ? (
            <>
              <h2>{people[on].name}</h2>
              <div>
                <p>{people[on].line}</p>
                <p><strong>{t.without(people[on].name)}:</strong> {t.missing[on]}</p>
              </div>
            </>
          ) : (
            <p className={s.pick}>{t.pick}</p>
          )}
        </div>
      </div>
    </section>
  );
}
