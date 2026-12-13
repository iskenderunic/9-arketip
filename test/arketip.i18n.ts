import type { Locale } from '@/lib/i18n';
import type { ArchetypeId } from './arketip';

export type Person = {
  name: string;
  /** Türkçe karşılığı (İngilizcede boş) */
  alt?: string;
  /** Tek cümlelik işlev */
  line: string;
  about: string;
  strength: string;
  blind: string;
  partner: ArchetypeId;
  partnerWhy: string;
};
export type Question = { q: string; o: Partial<Record<ArchetypeId, string>> };
type Text = {
  title: string;
  lead: string;
  start: string;
  meet: string;
  meetLead: string;
  sceneAlt: string;
  pickFirst: string;
  pickSecond: string;
  progress: (n: number, total: number) => string;
  back: string;
  quit: string;
  tieQ: string;
  tieHint: string;
  resultPre: string;
  second: (name: string, pct: string) => string;
  tiedWith: (names: string) => string;
  pct: (n: number) => string;
  ratios: string;
  ratiosLead: string;
  strength: string;
  blind: string;
  partner: string;
  share: string;
  copied: string;
  copyFail: string;
  shareText: (name: string) => string;
  again: string;
  how: string;
  howBody: string[];
  sources: string;
  concept: string;
  back2: string;
  people: Record<ArchetypeId, Person>;
  questions: Question[];
};

/* Soruların sırası arketip.ts içindeki TRIPLES ile aynıdır (test denetler). */
export const ARKETIP_TEXT: Record<Locale, Text> = {
  tr: {
    title: 'Dokuz karakterden hangisi sensin?',
    lead: 'Herkeste dokuzundan da biraz vardır ama biri baskındır. 12 kısa soru, soru başına iki dokunuş; iki dakikada biter.',
    start: 'Teste başla',
    meet: 'Atölyedeki dokuz kişi',
    meetLead: 'Bir fikrin hayata geçmesi için dokuzunun da işine ihtiyaç var.',
    sceneAlt: 'Eski bir atölyede işinin başındaki dokuz karakter: mimar, üretici, operatör, sentezleyici, stratejist, sorgulayıcı, anlatıcı, bağlayıcı ve satıcı',
    pickFirst: 'İki seçim yapacaksın. Önce sana en çok uyanı seç.',
    pickSecond: 'Kalan ikisinden sana daha yakın olanı da seç, sonraki soruya geçelim.',
    progress: (n, total) => `Soru ${n} / ${total}`,
    back: 'Geri',
    quit: 'Testten çık',
    tieQ: 'Son karar: hangisi daha çok sensin?',
    tieHint: 'Zirvede eşitlik var, birini seç',
    resultPre: 'Baskın karakterin',
    second: (name, pct) => `Hemen arkandaki: ${name}, ${pct}`,
    tiedWith: (names) => `${names} ile aynı puanda; öne geçeni senin cevapların belirledi.`,
    pct: (n) => `%${n}`,
    ratios: 'Dokuz karakterin sendeki payı',
    ratiosLead: 'Her kişinin ışığı, sendeki payı kadar yanıyor.',
    strength: 'Güçlü yanın',
    blind: 'Kör noktan',
    partner: 'Yanına al',
    share: 'Sonucu paylaş',
    copied: 'Bağlantı kopyalandı',
    copyFail: 'Kopyalanamadı. Adres çubuğundaki bağlantıyı kullan.',
    shareText: (name) => `9 Arketip testinde baskın karakterim ${name} çıktı. Seninki hangisi?`,
    again: 'Testi baştan çöz',
    how: 'Test nasıl ölçüyor?',
    howBody: [
      'Her soruda üç karakter yan yana gelir ve sen onları sıralarsın: ilk seçtiğin 2, ikincisi 1 puan alır. 12 soruda her karakter diğer sekiziyle tam bir kez karşılaşır, böylece hiçbiri daha sık göründüğü için öne geçmez.',
      'Yüzdeler, dağıttığın 36 puanın dokuz karaktere bölünmüş halidir. Yüzde, o rolde ne kadar iyi olduğunu değil, diğerlerine göre ne kadar öne çıktığını söyler.',
      'Bu bir kendini tanıma oyunudur; klinik ya da geçerliliği sınanmış bir kişilik ölçeği değildir. Cevapların cihazından çıkmaz.',
    ],
    sources: 'Modelin beslendiği kaynaklar: Meredith Belbin’in takım rolleri, Carl Gustav Jung’un arketipleri, Beş Faktör kişilik modeli, Tom Kelley’nin “The Ten Faces of Innovation” ve Margaret Mark ile Carol S. Pearson’ın “The Hero and the Outlaw” kitapları.',
    concept: 'Modelin arkasındaki yaklaşımı oku',
    back2: 'Projeler',
    people: {
      maker: {
        name: 'Maker', alt: 'Üretici',
        line: 'Fikri somut ürüne, koda veya esere dönüştürür.',
        about: 'Sen bir şeyi anlamak için onu yaparsın. Konuşulan fikir, elinde çalışan bir parçaya dönüşene kadar sana yarım gelir.',
        strength: 'Başkaları tartışırken sen ilk çalışan halini ortaya koyarsın.',
        blind: 'Yapmanın keyfi, yapılanın gerekli olup olmadığını unutturabilir.',
        partner: 'seller', partnerWhy: 'Yaptığını, ona ihtiyaç duyan insanlara ulaştırır.',
      },
      seller: {
        name: 'Seller', alt: 'Satıcı',
        line: 'Değeri ticari karşılığa ve kaynağa çevirir.',
        about: 'Sen bir işin karşılığını görürsün. Kimin neye ihtiyaç duyduğunu ve bunun için ne vereceğini çabuk kavrarsın.',
        strength: 'İyi bir işi, kendini döndüren bir işe çevirirsin.',
        blind: 'Verdiğin söz, ekibin yetişebileceğinden büyük olabilir.',
        partner: 'operator', partnerWhy: 'Verdiğin sözün her seferinde tutulmasını sağlar.',
      },
      storyteller: {
        name: 'Storyteller', alt: 'Anlatıcı',
        line: 'İşe ruh, anlam ve ortak bir hikâye katar.',
        about: 'Sen bir işin neden var olduğunu insanlara hissettirirsin. Seni dinleyen, kendini o hikâyenin içinde bulur.',
        strength: 'Dağınık insanları tek bir anlam etrafında toplarsın.',
        blind: 'Güzel anlatılan şey, henüz yapılmamış olabilir.',
        partner: 'maker', partnerWhy: 'Anlattığını elle tutulur hale getirir.',
      },
      architect: {
        name: 'Architect', alt: 'Mimar',
        line: 'Büyük resmi ve sistem altyapısını tasarlar.',
        about: 'Sen parçaları değil, aralarındaki bağları görürsün. Bir işin bugün nasıl durduğu kadar yarın nasıl büyüyeceğini düşünürsün.',
        strength: 'Büyüdükçe dağılmayan yapılar kurarsın.',
        blind: 'Kusursuz planı beklerken ilk adım gecikebilir.',
        partner: 'maker', partnerWhy: 'Çizdiğini hemen dener ve plana gerçeği taşır.',
      },
      connector: {
        name: 'Connector', alt: 'Bağlayıcı',
        line: 'Doğru insanları ve kaynakları bir araya getirip güven ağı kurar.',
        about: 'Senin aklında işler değil insanlar dolaşır: kim kimi tanımalı, kim kime iyi gelir. Güven senin para birimin.',
        strength: 'Bir telefonla, aylarca aranacak kişiyi masaya getirirsin.',
        blind: 'Herkese yetişirken kendi işin sona kalabilir.',
        partner: 'strategist', partnerWhy: 'Ağındaki gücü tek bir yöne çevirir.',
      },
      strategist: {
        name: 'Strategist', alt: 'Stratejist',
        line: 'Yönü, uzun vadeli hamleleri ve kaynak dağılımını belirler.',
        about: 'Sen masaya birkaç hamle ileriden bakarsın. Neyin yapılacağı kadar neyin yapılmayacağına da karar verirsin.',
        strength: 'Belirsizlikte sakin kalır, gücü doğru yere yığarsın.',
        blind: 'Haritaya bakarken sahada değişeni kaçırabilirsin.',
        partner: 'operator', partnerWhy: 'Kararını her gün yürüyen bir işe dönüştürür.',
      },
      synthesizer: {
        name: 'Synthesizer', alt: 'Sentezleyici',
        line: 'Karmaşık bilgiyi damıtarak net içgörülere dönüştürür.',
        about: 'Sen gürültünün içindeki örüntüyü duyarsın. Uzak konuları yan yana koyar, herkesin baktığı yerde görülmeyeni bulursun.',
        strength: 'Saatler süren karmaşayı tek bir net cümleye indirirsin.',
        blind: 'Biraz daha veri isteği, karar anını erteleyebilir.',
        partner: 'strategist', partnerWhy: 'Bulduğun içgörüyü karara bağlar.',
      },
      operator: {
        name: 'Operator', alt: 'Operatör',
        line: 'İşi tekrarlanabilir, verimli ve sürdürülebilir bir işleyişe oturtur.',
        about: 'Sen bir işin yarın da aynı iyilikte yürümesini sağlarsın. Kaos seni yormaz, sıraya dizilecek malzeme gibi gelir.',
        strength: 'Sen varken işler unutulmaz, aksamaz, kişiye bağlı kalmaz.',
        blind: 'İşleyen düzeni korurken yeni olanı geri çevirebilirsin.',
        partner: 'challenger', partnerWhy: 'Düzenin eskiyen yerini sana erkenden gösterir.',
      },
      challenger: {
        name: 'Challenger', alt: 'Sorgulayıcı',
        line: 'Kabulleri test eder, kör noktaları bulur ve gelişimi tetikler.',
        about: 'Sen herkesin başını salladığı anda durup “emin miyiz?” dersin. Derdin karşı çıkmak değil, işin sağlam olmasıdır.',
        strength: 'Pahalıya patlayacak hatayı daha ucuzken yakalarsın.',
        blind: 'Haklı olduğunda bile sertliğin duyulur, sözün duyulmaz.',
        partner: 'connector', partnerWhy: 'Eleştirinin güven içinde konuşulmasını sağlar.',
      },
    },
    questions: [
      { q: 'Aklına yeni bir fikir geldi. İlk işin?', o: { maker: 'Hemen bir deneme yapmak', seller: 'Bunu kim alır, öğrenmek', storyteller: 'Birine heyecanla anlatmak' } },
      { q: 'Büyük bir iş başlıyor. Önce neyi netleştirirsin?', o: { architect: 'Parçalar nasıl birleşecek', connector: 'Kimler bir araya gelecek', strategist: 'Hangi yöne gidilecek' } },
      { q: 'Toplantı uzadıkça uzadı. Ne yaparsın?', o: { synthesizer: 'Konuşulanı üç cümlede toplarım', operator: 'Kim, neyi, ne zaman yapacak yazarım', challenger: 'Kimsenin sormadığını sorarım' } },
      { q: 'Boş bir cumartesi. Seni ne çeker?', o: { maker: 'Elimle bir şey yapmak', architect: 'Bir düzeni baştan tasarlamak', synthesizer: 'Bir konunun derinine inmek' } },
      { q: 'Kalabalık bir etkinliktesin. Kendini nerede bulursun?', o: { seller: 'Bir anlaşmanın kapısını açarken', connector: 'İki kişiyi tanıştırırken', operator: 'Akış aksamasın diye koştururken' } },
      { q: 'Ekibin hevesi kaçtı. Nasıl toparlarsın?', o: { storyteller: 'Neden başladığımızı hatırlatırım', strategist: 'Daha net bir hedef koyarım', challenger: 'Yanlış gideni açıkça söylerim' } },
      { q: 'Bir sorunda takıldın. İlk refleksin?', o: { maker: 'Kurcalaya kurcalaya çözmek', connector: 'Bilen birini aramak', challenger: 'Soru doğru mu diye bakmak' } },
      { q: 'Rakibin senden önce davrandı. Ne yaparsın?', o: { seller: 'Müşterilerle hemen konuşurum', strategist: 'Sonraki hamlemi planlarım', synthesizer: 'Neden işe yaradığını çözerim' } },
      { q: 'Yeni gelen birine işi nasıl anlatırsın?', o: { storyteller: 'Bir hikâyeyle', architect: 'Bütünün şemasıyla', operator: 'Adım adım bir listeyle' } },
      { q: 'Günün ne zaman iyi geçmiş sayılır?', o: { maker: 'Ortaya yeni bir şey çıktıysa', strategist: 'Doğru kararı verdiysem', operator: 'Her şey saat gibi işlediyse' } },
      { q: 'Hangisini duymak daha çok hoşuna gider?', o: { seller: '“Beni ikna ettin.”', architect: '“Bu yapı yıllarca dayanır.”', challenger: '“Bunu hiç düşünmemiştik.”' } },
      { q: 'Arkadaşların en çok ne için sana gelir?', o: { storyteller: 'Anlatışımı dinlemek için', connector: 'Doğru kişiye ulaşmak için', synthesizer: 'Karışık bir şeyi çözmek için' } },
    ],
  },
  en: {
    title: 'Which of the nine are you?',
    lead: 'Everyone carries a little of all nine, but one leads. 12 short questions, two taps each; done in two minutes.',
    start: 'Start the test',
    meet: 'The nine in the workshop',
    meetLead: 'Bringing an idea to life takes the work of all nine.',
    sceneAlt: 'Nine characters at work in an old workshop: architect, maker, operator, synthesizer, strategist, challenger, storyteller, connector and seller',
    pickFirst: 'You have two picks. First, the one most like you.',
    pickSecond: 'Now pick the closer of the other two to move on.',
    progress: (n, total) => `Question ${n} of ${total}`,
    back: 'Back',
    quit: 'Leave the test',
    tieQ: 'Final call: which is more you?',
    tieHint: 'There is a tie at the top, pick one',
    resultPre: 'Your leading character',
    second: (name, pct) => `Right behind you: ${name}, ${pct}`,
    tiedWith: (names) => `You scored the same for ${names}; your own answers settled it.`,
    pct: (n) => `${n}%`,
    ratios: 'How much of each you carry',
    ratiosLead: 'Each person is lit by their share in you.',
    strength: 'Your strength',
    blind: 'Your blind spot',
    partner: 'Work with',
    share: 'Share the result',
    copied: 'Link copied',
    copyFail: 'Could not copy. Use the link in the address bar.',
    shareText: (name) => `My leading character in the 9 Archetypes test is the ${name}. Which one is yours?`,
    again: 'Take the test again',
    how: 'How does the test measure?',
    howBody: [
      'Each question puts three characters side by side and you rank them: your first pick gets 2 points, your second gets 1. Across 12 questions every character meets each of the other eight exactly once, so none gets ahead by simply appearing more often.',
      'The percentages are the 36 points you handed out, split across the nine. A percentage does not say how good you are in that role, only how far it stands out against the others.',
      'This is a game for knowing yourself better, not a clinical or validated personality scale. Your answers never leave your device.',
    ],
    sources: 'The model draws on Meredith Belbin’s team roles, Carl Gustav Jung’s archetypes, the Big Five personality model, Tom Kelley’s “The Ten Faces of Innovation” and “The Hero and the Outlaw” by Margaret Mark and Carol S. Pearson.',
    concept: 'Read the approach behind the model',
    back2: 'Projects',
    people: {
      maker: {
        name: 'Maker',
        line: 'Turns an idea into a product, code or a work.',
        about: 'You make things in order to understand them. An idea feels unfinished to you until it is a working piece in your hands.',
        strength: 'While others debate, you put the first working version on the table.',
        blind: 'The joy of making can hide the question of whether it is needed.',
        partner: 'seller', partnerWhy: 'Gets what you made to the people who need it.',
      },
      seller: {
        name: 'Seller',
        line: 'Turns value into revenue and resources.',
        about: 'You see what a thing is worth. You quickly grasp who needs what, and what they would give for it.',
        strength: 'You turn good work into work that pays for itself.',
        blind: 'Your promise can be bigger than the team can deliver.',
        partner: 'operator', partnerWhy: 'Makes sure your promise is kept every time.',
      },
      storyteller: {
        name: 'Storyteller',
        line: 'Gives the work soul, meaning and a shared story.',
        about: 'You make people feel why something exists. Those who listen find themselves inside the story.',
        strength: 'You gather scattered people around one meaning.',
        blind: 'What is told beautifully may not have been built yet.',
        partner: 'maker', partnerWhy: 'Makes what you describe tangible.',
      },
      architect: {
        name: 'Architect',
        line: 'Designs the big picture and the system beneath it.',
        about: 'You see the joints rather than the parts. You think about how a thing will grow as much as how it stands today.',
        strength: 'You build structures that hold together as they grow.',
        blind: 'Waiting for the perfect plan can delay the first step.',
        partner: 'maker', partnerWhy: 'Tries what you draw and brings reality back to the plan.',
      },
      connector: {
        name: 'Connector',
        line: 'Brings the right people and resources together and builds trust.',
        about: 'Your mind is full of people, not tasks: who should meet whom, who is good for whom. Trust is your currency.',
        strength: 'One call from you brings in the person others would search months for.',
        blind: 'While you help everyone, your own work can come last.',
        partner: 'strategist', partnerWhy: 'Points the strength of your network in one direction.',
      },
      strategist: {
        name: 'Strategist',
        line: 'Sets the direction, the long-term moves and where resources go.',
        about: 'You look at the table a few moves ahead. You decide what will not be done as firmly as what will.',
        strength: 'You stay calm in uncertainty and put the weight in the right place.',
        blind: 'Eyes on the map, you can miss what changed on the ground.',
        partner: 'operator', partnerWhy: 'Turns your decision into work that runs every day.',
      },
      synthesizer: {
        name: 'Synthesizer',
        line: 'Distills complex information into clear insight.',
        about: 'You hear the pattern inside the noise. You set distant subjects side by side and find what others look straight past.',
        strength: 'You bring hours of confusion down to one clear sentence.',
        blind: 'Wanting a little more data can postpone the decision.',
        partner: 'strategist', partnerWhy: 'Turns your insight into a decision.',
      },
      operator: {
        name: 'Operator',
        line: 'Makes the work repeatable, efficient and sustainable.',
        about: 'You make sure a thing runs just as well tomorrow. Chaos does not tire you; it is material waiting to be put in order.',
        strength: 'With you around, nothing is forgotten, stalls or depends on one person.',
        blind: 'Protecting what works, you may turn away what is new.',
        partner: 'challenger', partnerWhy: 'Shows you early where the routine is ageing.',
      },
      challenger: {
        name: 'Challenger',
        line: 'Tests assumptions, finds blind spots and triggers growth.',
        about: 'When everyone nods, you stop and ask “are we sure?”. You are not after conflict; you want the work to hold.',
        strength: 'You catch the expensive mistake while it is still cheap.',
        blind: 'Even when you are right, people may hear the edge and miss the point.',
        partner: 'connector', partnerWhy: 'Makes room for criticism to be heard with trust.',
      },
    },
    questions: [
      { q: 'A new idea strikes you. First move?', o: { maker: 'Build a rough version', seller: 'Find out who would buy it', storyteller: 'Tell someone, with excitement' } },
      { q: 'Something big is starting. What do you settle first?', o: { architect: 'How the parts fit together', connector: 'Who needs to be involved', strategist: 'Which way we are heading' } },
      { q: 'The meeting drags on and on. What do you do?', o: { synthesizer: 'Sum it up in three sentences', operator: 'Write down who does what by when', challenger: 'Ask what nobody has asked' } },
      { q: 'A free Saturday. What pulls you in?', o: { maker: 'Making something by hand', architect: 'Redesigning how something works', synthesizer: 'Going deep into a subject' } },
      { q: 'You are at a crowded event. Where do you end up?', o: { seller: 'Opening the door to a deal', connector: 'Introducing two people', operator: 'Keeping things running on time' } },
      { q: 'The team has lost its spark. How do you bring it back?', o: { storyteller: 'Remind them why we started', strategist: 'Set a clearer goal', challenger: 'Say openly what went wrong' } },
      { q: 'You are stuck on a problem. First reflex?', o: { maker: 'Tinker until it works', connector: 'Call someone who knows', challenger: 'Check if it is the right question' } },
      { q: 'A competitor got there first. What do you do?', o: { seller: 'Talk to customers right away', strategist: 'Plan my next move', synthesizer: 'Work out why it succeeded' } },
      { q: 'How do you explain the work to a newcomer?', o: { storyteller: 'With a story', architect: 'With a map of the whole', operator: 'With a step-by-step list' } },
      { q: 'What makes it a good day?', o: { maker: 'Something new exists', strategist: 'I made the right call', operator: 'Everything ran like clockwork' } },
      { q: 'Which would you rather hear?', o: { seller: '“You convinced me.”', architect: '“This will stand for years.”', challenger: '“We never thought of that.”' } },
      { q: 'What do friends come to you for most?', o: { storyteller: 'To hear me tell it', connector: 'To reach the right person', synthesizer: 'To untangle something confusing' } },
    ],
  },
};
