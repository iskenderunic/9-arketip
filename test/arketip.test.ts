import { describe, expect, it } from 'vitest';
import { IDS, TRIPLES, decodeResult, encodeResult, leaders, scoreAnswers, toPercents, type Answer } from './arketip';
import { ARKETIP_TEXT } from './arketip.i18n';

// Tekrarlanabilir rastgele sayı
function rng(seed: number) {
  return () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
}
const randomAnswers = (r: () => number) =>
  TRIPLES.map((t) => {
    const a = [...t].sort(() => r() - 0.5);
    return [a[0], a[1]] as Answer;
  });

describe('9 arketip testi', () => {
  it('her arketip 4 soruda çıkar, her çift tam bir kez karşılaşır', () => {
    for (const id of IDS) expect(TRIPLES.filter((t) => t.includes(id))).toHaveLength(4);
    for (const a of IDS) for (const b of IDS) if (a !== b) expect(TRIPLES.filter((t) => t.includes(a) && t.includes(b))).toHaveLength(1);
  });

  it('her arketip baskın çıkabilir ve hep onu seçen kişide tek lider olur', () => {
    for (const id of IDS) {
      const answers = TRIPLES.map((t) => {
        const o = [...t].sort((a, b) => Number(b === id) - Number(a === id));
        return [o[0], o[1]] as Answer;
      });
      expect(leaders(answers)).toEqual([id]);
    }
  });

  it('zirvede iki kişi kalırsa doğrudan karşılaşmaları belirler, son soruya gerek kalmaz', () => {
    const r = rng(3);
    for (let i = 0; i < 5000; i++) expect(leaders(randomAnswers(r))).not.toHaveLength(2);
  });

  it('yüzdeler 100 eder, sonuç kodu geri okunur', () => {
    const r = rng(7);
    for (let i = 0; i < 2000; i++) {
      const answers = randomAnswers(r);
      const scores = scoreAnswers(answers);
      const top = leaders(answers);
      expect(top.length).toBeGreaterThan(0);
      expect(Object.values(toPercents(scores)).reduce((a, b) => a + b, 0)).toBe(100);
      expect(decodeResult(encodeResult({ main: top[0], scores }))).toEqual({ main: top[0], scores });
    }
    expect(decodeResult('0123')).toBeNull();
    expect(decodeResult('0888888888')).toBeNull();
  });

  it('iki dilde de her üçlünün sorusu ve metni var', () => {
    for (const t of Object.values(ARKETIP_TEXT)) {
      expect(t.questions).toHaveLength(TRIPLES.length);
      t.questions.forEach((q, i) => expect(Object.keys(q.o).sort()).toEqual([...TRIPLES[i]].sort()));
      for (const id of IDS) expect(t.people[id].partner).not.toBe(id);
    }
  });
});
