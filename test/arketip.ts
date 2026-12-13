/* 9 Arketip testi: puanlama çekirdeği (saf fonksiyonlar, arayüzden bağımsız).
   Düzen: 9 arketip, 12 soru, soru başına 3 seçenek (AG(2,3) dengeli tasarımı). Her arketip 4 soruda çıkar ve
   diğer sekizinin her biriyle TAM BİR KEZ karşılaşır; kimse daha çok görünerek öne geçmez.
   Her soruda iki dokunuş: ilk seçilen 2, ikinci 1, kalan 0 puan. Arketip başına en çok 8, toplam hep 36. */

export const IDS = [
  'maker', 'seller', 'storyteller', 'architect', 'connector', 'strategist', 'synthesizer', 'operator', 'challenger',
] as const;
export type ArchetypeId = (typeof IDS)[number];
export type Triple = readonly [ArchetypeId, ArchetypeId, ArchetypeId];

/** Soruların arketip üçlüleri; metinler aynı sırayla arketip.i18n.ts içindedir. */
export const TRIPLES: readonly Triple[] = [
  ['maker', 'seller', 'storyteller'],
  ['architect', 'connector', 'strategist'],
  ['synthesizer', 'operator', 'challenger'],
  ['maker', 'architect', 'synthesizer'],
  ['seller', 'connector', 'operator'],
  ['storyteller', 'strategist', 'challenger'],
  ['maker', 'connector', 'challenger'],
  ['seller', 'strategist', 'synthesizer'],
  ['storyteller', 'architect', 'operator'],
  ['maker', 'strategist', 'operator'],
  ['seller', 'architect', 'challenger'],
  ['storyteller', 'connector', 'synthesizer'],
];

/** Bir sorunun cevabı: [en çok ben, ikinci]. */
export type Answer = readonly [ArchetypeId, ArchetypeId];
export type Scores = Record<ArchetypeId, number>;

export function scoreAnswers(answers: readonly Answer[]): Scores {
  const s = Object.fromEntries(IDS.map((id) => [id, 0])) as Scores;
  for (const [first, second] of answers) {
    s[first] += 2;
    s[second] += 1;
  }
  return s;
}

/**
 * Zirvedekiler. Tek kişi dönerse baskın arketip odur. Puan eşitse önce birbirleriyle karşılaştıkları sorulara,
 * sonra kaç kez ilk seçildiklerine bakılır; hâlâ eşitse hepsi döner ve kullanıcıya son bir soru sorulur.
 */
export function leaders(answers: readonly Answer[]): ArchetypeId[] {
  const s = scoreAnswers(answers);
  const best = (ids: ArchetypeId[], val: (id: ArchetypeId) => number) => {
    const top = Math.max(...ids.map(val));
    return ids.filter((id) => val(id) === top);
  };
  let tied = best([...IDS], (id) => s[id]);
  if (tied.length === 1) return tied;

  const rank = (q: number, id: ArchetypeId) => (answers[q][0] === id ? 2 : answers[q][1] === id ? 1 : 0);
  const beats = (id: ArchetypeId, other: ArchetypeId) => {
    const q = TRIPLES.findIndex((t) => t.includes(id) && t.includes(other));
    return id !== other && q < answers.length && rank(q, id) > rank(q, other);
  };
  // Grup daraldıkça kalanlar kendi aralarında yeniden karşılaştırılır.
  const duel = (ids: ArchetypeId[]): ArchetypeId[] => {
    const next = best(ids, (id) => ids.filter((other) => beats(id, other)).length);
    return next.length === 1 || next.length === ids.length ? next : duel(next);
  };
  tied = duel(tied);
  if (tied.length === 1) return tied;
  return duel(best(tied, (id) => answers.filter((a) => a[0] === id).length));
}

/** Puanları toplamı tam 100 olan tam sayı yüzdelere çevirir (en büyük kalan yöntemi). */
export function toPercents(scores: Scores): Scores {
  const total = IDS.reduce((n, id) => n + scores[id], 0) || 1;
  const raw = IDS.map((id) => ({ id, v: (scores[id] / total) * 100 }));
  const out = Object.fromEntries(raw.map(({ id, v }) => [id, Math.floor(v)])) as Scores;
  let left = 100 - IDS.reduce((n, id) => n + out[id], 0);
  for (const { id, v } of [...raw].sort((a, b) => (b.v % 1) - (a.v % 1))) {
    if (left <= 0 || v === 0) break;
    out[id] += 1;
    left -= 1;
  }
  return out;
}

export type Result = { main: ArchetypeId; scores: Scores };

/** Baskın arketip başta, gerisi puana göre. */
export function ranking({ main, scores }: Result): ArchetypeId[] {
  return [...IDS].sort((a, b) => (a === main ? -1 : b === main ? 1 : scores[b] - scores[a]));
}

/** Sonucun adres çubuğundaki hali: baskının sırası + dokuz puan. Sunucuya hiçbir şey gönderilmez. */
export const encodeResult = ({ main, scores }: Result) => `${IDS.indexOf(main)}${IDS.map((id) => scores[id]).join('')}`;

export function decodeResult(code: string): Result | null {
  if (!/^[0-8]{10}$/.test(code)) return null;
  const main = IDS[Number(code[0])];
  const scores = Object.fromEntries(IDS.map((id, i) => [id, Number(code[i + 1])])) as Scores;
  const values = IDS.map((id) => scores[id]);
  if (values.reduce((a, b) => a + b, 0) !== 36 || scores[main] !== Math.max(...values)) return null;
  return { main, scores };
}
