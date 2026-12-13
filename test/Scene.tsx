import type { CSSProperties } from 'react';
import type { ArchetypeId } from './arketip';
import s from './arketip.module.css';

/* Atölye sahnesi: test (/projeler/9-arketip) ve kavram sayfası (/9-arketip) birlikte kullanır. */

export const IMG = '/projects/9-arketip';

/** Kişilerin sahnedeki yeri, görselin yüzdesi: yüz merkezi x/y ve ışığın yarı genişliği. Soldan sağa sıralı. */
export const SPOT: { id: ArchetypeId; x: number; y: number; r: number }[] = [
  { id: 'architect', x: 10.3, y: 47, r: 8.5 },
  { id: 'maker', x: 19.8, y: 43, r: 7 },
  { id: 'operator', x: 29.8, y: 45, r: 6.2 },
  { id: 'synthesizer', x: 40.6, y: 50, r: 6 },
  { id: 'strategist', x: 50.2, y: 46, r: 8 },
  { id: 'challenger', x: 61.6, y: 43, r: 5.2 },
  { id: 'storyteller', x: 72, y: 43, r: 6.4 },
  { id: 'connector', x: 81, y: 46, r: 5.6 },
  { id: 'seller', x: 91.6, y: 43, r: 7.5 },
];
export const spotOf = (id: ArchetypeId) => SPOT.find((p) => p.id === id)!;

/** Atölye. light: kişi başına 0..1 ışık; base: odanın genel ışığı; focus: kameranın baktığı kişi. */
export function Scene({ light, base, focus, zoom = 1 }: { light: Partial<Record<ArchetypeId, number>>; base: number; focus: ArchetypeId; zoom?: number }) {
  const f = spotOf(focus);
  return (
    <div className={s.scene} aria-hidden>
      <div
        className={s.camera}
        style={{ '--fx': f.x / 100, '--fy': f.y / 100, '--zoom': zoom, '--at': f.x < 40 ? 0.3 : 0.7 } as CSSProperties}
      >
        <div className={s.room} style={{ opacity: base }} />
        {SPOT.map((p) => (
          <div
            key={p.id}
            className={s.lamp}
            style={{ opacity: light[p.id] ?? 0, '--x': `${p.x}%`, '--y': `${p.y + 14}%`, '--r': `${p.r}%` } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
