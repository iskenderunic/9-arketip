import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ARKETIP_TEXT } from '@/app/projeler/9-arketip/arketip.i18n';
import type { ArchetypeId } from '@/app/projeler/9-arketip/arketip';
import { IMG } from '@/app/projeler/9-arketip/Scene';
import { localizeHref, type Locale } from '@/lib/i18n';
import { AtolyeHero } from './AtolyeHero';
import { KAVRAM_TEXT } from './kavram.i18n';
import s from './kavram.module.css';

/** 9 Arketip kavram sayfası: /9-arketip (tr) ve /en/9-archetypes (en) aynı bileşeni çizer.
    Sayfanın tamamı herkese açıktır ve MIT ile lisanslıdır (public/projects/9-arketip/LICENSE.txt). Görseller testle ortaktır. */
export function KavramView({ locale }: { locale: Locale }) {
  const t = KAVRAM_TEXT[locale];
  const people = ARKETIP_TEXT[locale].people;
  const Face = ({ id }: { id: ArchetypeId }) => (
    <figure>
      <img src={`${IMG}/${id}.webp`} alt="" width={560} height={700} loading="lazy" decoding="async" />
      <figcaption>{people[id].name}</figcaption>
    </figure>
  );

  return (
    <div className={s.page}>
      <AtolyeHero locale={locale} />

      <section className={s.section} aria-labelledby="dongu">
        <h2 id="dongu">{t.loopTitle}</h2>
        <p className={s.lead}>{t.loopLead}</p>
        <ol className={s.loop}>
          {t.loop.map((step) => (
            <li key={step.name} style={{ '--n': step.who.length } as CSSProperties}>
              <div className={s.faces}>{step.who.map((id) => <Face key={id} id={id} />)}</div>
              <h3>{step.name}</h3>
              <p className={s.ask}>{step.ask}</p>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <p className={s.back}>{t.loopBack}</p>
      </section>

      <section className={s.test}>
        <p>{t.testLead}</p>
        <Link href={localizeHref('/projeler/9-arketip', locale)}>{t.test}</Link>
      </section>

      <section className={s.section} aria-labelledby="ikililer">
        <h2 id="ikililer">{t.pairsTitle}</h2>
        <p className={s.lead}>{t.pairsLead}</p>
        <ul className={s.pairs}>
          {t.pairs.map((p) => (
            <li key={p.a + p.b}>
              <div className={s.faces}><Face id={p.a} /><Face id={p.b} /></div>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${s.section} ${s.split}`} aria-labelledby="ekip">
        <h2 id="ekip">{t.teamTitle}</h2>
        <ol className={s.steps}>
          {t.team.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.body}</p></li>)}
        </ol>
      </section>

      <section className={`${s.section} ${s.split}`} aria-labelledby="ajanlar">
        <h2 id="ajanlar">{t.agentsTitle}</h2>
        <div>
          {t.agents.map((p) => <p key={p}>{p}</p>)}
          <p><Link href={localizeHref('/h2a2a2h', locale)}>{t.agentsLink}</Link></p>
        </div>
      </section>

      <section className={`${s.section} ${s.split}`} aria-labelledby="yedi">
        <h2 id="yedi">{t.sevenTitle}</h2>
        <div>{t.seven.map((p) => <p key={p}>{p}</p>)}</div>
      </section>

      <section className={`${s.section} ${s.split}`} aria-labelledby="dayanak">
        <h2 id="dayanak">{t.basisTitle}</h2>
        <div>
          <p>{t.basisLead}</p>
          <dl className={s.basis}>
            {t.basis.map((b) => <div key={b.who}><dt>{b.who}</dt><dd>{b.body}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className={`${s.section} ${s.split}`} aria-labelledby="lisans">
        <h2 id="lisans">{t.licenseTitle}</h2>
        <div>
          {t.license.map((p) => <p key={p}>{p}</p>)}
          <ul className={s.files}>
            <li><a href={`${IMG}/LICENSE.txt`}>{t.licenseFile}</a></li>
            <li><a href="https://github.com/iskenderunic/9-arketip">{t.licenseRepo}</a></li>
          </ul>
        </div>
      </section>
    </div>
  );
}
