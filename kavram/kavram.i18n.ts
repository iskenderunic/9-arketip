import type { Locale } from '@/lib/i18n';
import type { ArchetypeId } from '@/app/projeler/9-arketip/arketip';

type Text = {
  title: string;
  description: string;
  heading: string;
  lead: string;
  pick: string;
  /** Seçilen rol eksik olduğunda ne aksar */
  without: (name: string) => string;
  missing: Record<ArchetypeId, string>;
  loopTitle: string;
  loopLead: string;
  loop: { name: string; ask: string; who: ArchetypeId[]; body: string }[];
  loopBack: string;
  test: string;
  testLead: string;
  pairsTitle: string;
  pairsLead: string;
  pairs: { a: ArchetypeId; b: ArchetypeId; body: string }[];
  teamTitle: string;
  team: { title: string; body: string }[];
  agentsTitle: string;
  agents: string[];
  agentsLink: string;
  sevenTitle: string;
  seven: string[];
  basisTitle: string;
  basisLead: string;
  basis: { who: string; body: string }[];
  licenseTitle: string;
  license: string[];
  licenseFile: string;
  licenseZip: string;
};

export const KAVRAM_TEXT: Record<Locale, Text> = {
  tr: {
    title: '9 Arketip: bir fikri hayata geçiren dokuz rol',
    description: 'Bir fikrin hayata geçmesi dokuz farklı işin tamamlanmasına bağlıdır. 9 Arketip yaklaşımı bu rolleri, aralarındaki döngüyü ve biri eksik kalınca neyin aksadığını anlatır.',
    heading: '9 Arketip',
    lead: 'Bir fikir tek bir yetenekle değil, dokuz farklı işin tamamlanmasıyla hayata geçer. Birini seç: ne yaptığını ve o eksikken neyin aksadığını gör.',
    pick: 'Işığını yakmak için birini seç',
    without: (name) => `${name} yoksa`,
    missing: {
      maker: 'Herkes fikri konuşur, kimse çalışan bir parça göremez. Plan güzeldir ama ortada bir şey yoktur.',
      seller: 'İş beğenilir, ama karşılığını getirmez. Kaynak tükenince en iyi ürün bile durur.',
      storyteller: 'İş çalışır, ama kimse neden önemsemesi gerektiğini bilmez. Ekip de müşteri de bağ kuramaz.',
      architect: 'Parçalar tek tek iyidir, bir araya gelince tutmaz. Büyüdükçe her ekleme bir öncekini bozar.',
      connector: 'Doğru kişi bir telefon uzaktadır, ama kimse o numarayı bilmez. Ekip her şeyi tek başına yapmaya çalışır.',
      strategist: 'Herkes çok çalışır, ama farklı yönlere doğru. Enerji harcanır, yol alınmaz.',
      synthesizer: 'Bilgi birikir, anlam çıkmaz. Kararlar en son konuşana ya da en yüksek sese göre verilir.',
      operator: 'İlk seferinde harikadır, ikinci seferinde aksar. İş, onu yapan kişiye bağımlı kalır.',
      challenger: 'Herkes hemfikirdir, hata da bu yüzden görünmez. Yanlış varsayım en pahalı anında ortaya çıkar.',
    },
    loopTitle: 'Roller bir döngü kurar',
    loopLead: 'Dokuz rol aynı anda öne çıkmaz. İş ilerledikçe ağırlık birinden ötekine geçer, en sonda yeniden başa döner.',
    loop: [
      { name: 'Anla', ask: 'Gerçekte ne oluyor?', who: ['synthesizer', 'challenger'], body: 'Synthesizer dağınık bilgiden örüntüyü çıkarır, Challenger o örüntünün doğru olup olmadığını sınar.' },
      { name: 'Yön ver', ask: 'Nereye ve nasıl?', who: ['strategist', 'architect'], body: 'Strategist hangi işin yapılacağını seçer, Architect parçaların birbirine nasıl bağlanacağını çizer.' },
      { name: 'Yap', ask: 'Çalışıyor mu?', who: ['maker'], body: 'Maker çizileni elle tutulur hale getirir. Planın gerçekle ilk kez karşılaştığı yer burasıdır.' },
      { name: 'Ulaştır', ask: 'Kime, neden?', who: ['storyteller', 'connector', 'seller'], body: 'Storyteller anlamını kurar, Connector doğru insanlara açar, Seller değerin karşılığını geri getirir.' },
      { name: 'Sürdür', ask: 'Yarın da yürür mü?', who: ['operator'], body: 'Operator işi tekrarlanabilir kılar. Ortaya çıkan yeni veri de döngüyü başa, yani anlamaya döndürür.' },
    ],
    loopBack: 'Ve döngü yeniden anlamakla başlar.',
    test: 'Teste git',
    testLead: 'Senin ışığın hangisinde daha parlak? 12 soruluk test iki dakikada gösterir.',
    pairsTitle: 'Birbirine karışan roller',
    pairsLead: 'Yakın görünen iki rol aslında farklı sorulara cevap verir. Ayrımı bilmek, eksik olanı doğru adlandırmayı sağlar.',
    pairs: [
      { a: 'maker', b: 'architect', body: 'Maker parçayı yapar, Architect parçaların birbirine nasıl bağlanacağını kurar. Biri “çalışıyor mu?” diye sorar, öteki “büyüyünce de ayakta kalır mı?” diye.' },
      { a: 'maker', b: 'operator', body: 'Maker ilkini yapar, Operator yüzüncüsünün de aynı iyilikte çıkmasını sağlar. Yeni bir şey üretmek ile üretileni sürdürmek ayrı işlerdir.' },
      { a: 'seller', b: 'connector', body: 'Seller bir işlemi sonuca götürür, Connector ilişkiyi işlem olmadığında da yaşatır. Biri bugünün gelirini, öteki yarının güvenini kurar.' },
      { a: 'strategist', b: 'architect', body: 'Strategist nereye gidileceğine ve neyden vazgeçileceğine karar verir. Architect oraya dayanacak yapıyı tasarlar.' },
      { a: 'synthesizer', b: 'challenger', body: 'Synthesizer çok şeyi tek bir anlamda toplar, Challenger o anlamı zorlar. Biri sonucu bulur, öteki sonucun sağlamlığını.' },
    ],
    teamTitle: 'Bir ekipte nasıl kullanılır?',
    team: [
      { title: 'Herkes kendi ağırlığını bulsun', body: 'Ekipteki herkes testi çözer ve ilk iki rolünü yazar. Amaç insanları etiketlemek değil, hangi işin kime kolay geldiğini görmektir.' },
      { title: 'Dokuz rolü yan yana koyun', body: 'Her rolün altına onu bugün gerçekten yapan kişiyi yazın. Bir kişi birkaç rol taşıyabilir. Asıl bakılacak yer, altı boş kalan roldür.' },
      { title: 'Boş role bir sahip bulun', body: 'Boşluk üç yolla dolar: biri o rolü bilerek üstlenir, dışarıdan destek alınır ya da rolün bir kısmı yapay zekâ ajanına verilir.' },
    ],
    agentsTitle: 'Roller ve yapay zekâ ajanları',
    agents: [
      'Dokuz rolün hepsini bir insanın taşıması gerekmez. Bir ajan taslak üreterek Maker’a, kaynakları özetleyerek Synthesizer’a, tekrarlanan adımları yürüterek Operator’a yardım edebilir. İkinci bir ajan Challenger gibi davranıp ilkinin çıktısını sınayabilir.',
      'Yön, güven ve son karar ise insanda kalır. Ne yapılacağını seçmek, bir ilişkinin sorumluluğunu taşımak ve sonuca onay vermek devredilecek işler değildir. Bu ayrım, sitedeki H2A2A2H yaklaşımıyla aynı ilkeye dayanır: insan başlatır, ajanlar üretir ve denetler, insan onaylar.',
    ],
    agentsLink: 'H2A2A2H yaklaşımını oku',
    sevenTitle: 'Küçük ekipler için yedi rol',
    seven: [
      'Dokuz rol fazla geldiğinde iki birleştirme yapılabilir. Strategist ile Architect tek rolde buluşur: yönü seçen, yapıyı da çizer. Synthesizer ile Challenger da birleşir: anlamı bulan, onu sınar.',
      'Bunun bir bedeli vardır. Kendi planını çizen kişi yönünü, kendi bulgusunu sınayan kişi de kör noktasını daha zor görür. Birleştirilen rolde ikinci bir gözü baştan ayarlamak gerekir.',
    ],
    basisTitle: 'Neye dayanıyor?',
    basisLead: '9 Arketip bilimsel bir kişilik kuramı değil, pratik bir çerçevedir. Aşağıdaki çalışmalardan beslenir; rollerle kurulan eşleşmeler bizim yorumumuzdur.',
    basis: [
      { who: 'Meredith Belbin, takım rolleri', body: 'Yönetim ekipleri üzerindeki gözlemlerinden, başarının tek bir yetenekten çok birbirini tamamlayan davranışlardan geldiğini savundu. 1981’deki ilk modelinde sekiz rol vardı, dokuzuncusu (Specialist) sonradan eklendi. Yaklaşımın en yakın akrabası budur.' },
      { who: 'Carl Gustav Jung, arketipler', body: 'Arketip sözcüğünü, insanların ortak taşıdığı temel imge ve kalıplar için kullandı. Biz sözcüğü daha dar, bir işte üstlenilen rol anlamında kullanıyoruz.' },
      { who: 'Max Weber ve Erving Goffman', body: 'Weber’in “ideal tip”i, gerçeği anlamak için bilerek sadeleştirilmiş bir modeldir; dokuz rol de böyle okunmalıdır. Goffman ise insanların ortama göre farklı roller üstlendiğini gösterdi: roller sabit değildir.' },
      { who: 'Beş Faktör kişilik modeli', body: 'Kişiliği tiplerle değil, derecelerle ölçer. Testin tek bir etiket yerine dokuz oran göstermesinin nedeni budur.' },
      { who: 'Tom Kelley ve Yuval Noah Harari', body: 'Kelley, “The Ten Faces of Innovation” kitabında yeniliği on ayrı rol üzerinden anlattı. Harari ise büyük toplulukların ortak hikâyeler etrafında birleşebildiğini vurgular; Storyteller’ın döngüdeki yeri buradan gelir.' },
    ],
    licenseTitle: 'Açık kaynak, MIT lisansı',
    license: [
      '9 Arketip açık bir fikirdir. Modelin metinlerini, test sorularını ve kaynak kodunu kullanabilir, değiştirebilir, çoğaltabilir, kendi ürününe katabilir ve satabilirsin. İzin istemen gerekmez.',
      'Tek koşul var: metnin ya da kodun tamamını veya önemli bir bölümünü dağıtırken telif satırını ve lisans metnini yanında bulundur. Eserler olduğu gibi, garanti verilmeden sunulur. Sayfadaki fotoğraflar lisansın dışındadır.',
      'Copyright (c) 2026 Mustafa İskender',
    ],
    licenseFile: 'Lisans metnini oku',
    licenseZip: 'Metinleri ve kaynak kodu indir (zip)',
  },
  en: {
    title: '9 Archetypes: the nine roles that bring an idea to life',
    description: 'An idea comes to life only when nine different jobs get done. The 9 Archetypes approach describes these roles, the loop between them and what breaks when one is missing.',
    heading: '9 Archetypes',
    lead: 'An idea comes to life not through a single talent but when nine different jobs get done. Pick someone to see what they do and what breaks without them.',
    pick: 'Pick someone to light them up',
    without: (name) => `Without the ${name}`,
    missing: {
      maker: 'Everyone talks about the idea, nobody sees a working piece. The plan is beautiful and there is nothing on the table.',
      seller: 'People like the work, but it brings nothing back. When resources run out, even the best product stops.',
      storyteller: 'It works, but nobody knows why they should care. Neither the team nor the customer feels a bond.',
      architect: 'Each part is good, yet they do not hold together. As it grows, every addition breaks the one before.',
      connector: 'The right person is one call away, but nobody has the number. The team tries to do everything alone.',
      strategist: 'Everyone works hard, in different directions. Energy is spent and no ground is gained.',
      synthesizer: 'Information piles up without meaning. Decisions go to whoever spoke last, or loudest.',
      operator: 'It is wonderful the first time and stumbles the second. The work depends on the person doing it.',
      challenger: 'Everyone agrees, which is why nobody sees the mistake. The wrong assumption surfaces when it costs the most.',
    },
    loopTitle: 'The roles form a loop',
    loopLead: 'The nine do not lead all at once. As the work moves on, the weight passes from one to the next and finally returns to the start.',
    loop: [
      { name: 'Understand', ask: 'What is really going on?', who: ['synthesizer', 'challenger'], body: 'The Synthesizer draws the pattern out of scattered information; the Challenger tests whether it is true.' },
      { name: 'Direct', ask: 'Where to, and how?', who: ['strategist', 'architect'], body: 'The Strategist chooses what will be done; the Architect draws how the parts connect.' },
      { name: 'Make', ask: 'Does it work?', who: ['maker'], body: 'The Maker turns the drawing into something you can hold. This is where the plan first meets reality.' },
      { name: 'Reach', ask: 'For whom, and why?', who: ['storyteller', 'connector', 'seller'], body: 'The Storyteller gives it meaning, the Connector opens it to the right people, the Seller brings its value back.' },
      { name: 'Sustain', ask: 'Will it run tomorrow?', who: ['operator'], body: 'The Operator makes it repeatable. What is learned along the way sends the loop back to understanding.' },
    ],
    loopBack: 'And the loop starts again with understanding.',
    test: 'Go to the test',
    testLead: 'Where does your own light shine brightest? The 12-question test shows you in two minutes.',
    pairsTitle: 'Roles that get confused',
    pairsLead: 'Two roles that look alike answer different questions. Knowing the difference helps you name what is actually missing.',
    pairs: [
      { a: 'maker', b: 'architect', body: 'The Maker builds the part; the Architect works out how the parts connect. One asks “does it work?”, the other “will it stand when it grows?”.' },
      { a: 'maker', b: 'operator', body: 'The Maker makes the first one; the Operator makes sure the hundredth is just as good. Creating something new and keeping it running are separate jobs.' },
      { a: 'seller', b: 'connector', body: 'The Seller closes a transaction; the Connector keeps the relationship alive when there is none. One builds today’s revenue, the other tomorrow’s trust.' },
      { a: 'strategist', b: 'architect', body: 'The Strategist decides where to go and what to give up. The Architect designs the structure that can carry you there.' },
      { a: 'synthesizer', b: 'challenger', body: 'The Synthesizer gathers many things into one meaning; the Challenger puts pressure on it. One finds the conclusion, the other finds out whether it holds.' },
    ],
    teamTitle: 'How do you use it in a team?',
    team: [
      { title: 'Let everyone find their weight', body: 'Everyone on the team takes the test and writes down their top two roles. The point is not to label people but to see which work comes easily to whom.' },
      { title: 'Put the nine roles side by side', body: 'Under each role, write who really does it today. One person can carry several. The place to look is the role with nobody under it.' },
      { title: 'Find an owner for the empty role', body: 'A gap closes in one of three ways: someone takes the role on deliberately, you bring in outside help, or part of the role goes to an AI agent.' },
    ],
    agentsTitle: 'The roles and AI agents',
    agents: [
      'A human does not have to carry all nine. An agent can help the Maker by drafting, the Synthesizer by summarising sources and the Operator by running repeated steps. A second agent can act as the Challenger and test what the first one produced.',
      'Direction, trust and the final decision stay with people. Choosing what to do, carrying responsibility for a relationship and approving the result are not jobs to hand over. This follows the same principle as the H2A2A2H approach on this site: a human starts, agents produce and review, a human approves.',
    ],
    agentsLink: 'Read the H2A2A2H approach',
    sevenTitle: 'Seven roles for small teams',
    seven: [
      'When nine is too many, two pairs can merge. Strategist and Architect become one: whoever chooses the direction also draws the structure. Synthesizer and Challenger merge too: whoever finds the meaning also tests it.',
      'This has a price. People who draw their own plan find it harder to question the direction, and people who test their own findings find it harder to see their blind spot. A merged role needs a second pair of eyes from the start.',
    ],
    basisTitle: 'What is it based on?',
    basisLead: '9 Archetypes is a practical framework, not a scientific theory of personality. It draws on the work below; the links to the nine roles are our own interpretation.',
    basis: [
      { who: 'Meredith Belbin, team roles', body: 'From observing management teams, Belbin argued that success comes less from one talent than from behaviours that complete each other. The first model in 1981 had eight roles; the ninth, the Specialist, was added later. This is the closest relative of our approach.' },
      { who: 'Carl Gustav Jung, archetypes', body: 'Jung used the word for the basic images and patterns people share. We use it more narrowly, for a role someone takes on in a piece of work.' },
      { who: 'Max Weber and Erving Goffman', body: 'Weber’s “ideal type” is a model simplified on purpose to understand reality, and the nine roles should be read that way. Goffman showed that people take on different roles in different settings: roles are not fixed.' },
      { who: 'The Big Five personality model', body: 'It measures personality by degree, not by type. That is why the test shows nine shares instead of a single label.' },
      { who: 'Tom Kelley and Yuval Noah Harari', body: 'In “The Ten Faces of Innovation” Kelley described innovation through ten distinct roles. Harari stresses that large groups can unite around shared stories, which is where the Storyteller’s place in the loop comes from.' },
    ],
    licenseTitle: 'Open source, MIT licence',
    license: [
      '9 Archetypes is an open idea. You can use, change, copy and sell the model texts, the test questions and the source code, or build them into your own product. You do not need to ask.',
      'There is one condition: when you distribute all or a substantial part of the text or code, keep the copyright line and the licence text with it. Everything is provided as is, without warranty. The photographs on this page are not covered by the licence.',
      'Copyright (c) 2026 Mustafa İskender',
    ],
    licenseFile: 'Read the licence',
    licenseZip: 'Download the texts and source code (zip)',
  },
};
