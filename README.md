# 9 Arketip / 9 Archetypes

https://mustafaiskender.com/9-arketip · https://mustafaiskender.com/en/9-archetypes

Bir fikri hayata geçiren dokuz rol: model metinleri, 12 soruluk test ve kaynak kodu (Türkçe ve İngilizce).
The nine roles that bring an idea to life: model texts, the 12-question test and source code (Turkish and English).

| Rol / Role | Ne yapar | What it does |
| --- | --- | --- |
| Maker | Fikri çalışan bir şeye dönüştürür | Turns the idea into something that works |
| Seller | Değerin karşılığını geri getirir | Brings the value back |
| Storyteller | İşe anlam kazandırır | Gives the work its meaning |
| Architect | Parçaların nasıl bağlanacağını tasarlar | Designs how the parts connect |
| Connector | Doğru insanları bir araya getirir | Brings the right people together |
| Strategist | Yönü ve neyden vazgeçileceğini seçer | Chooses the direction and what to give up |
| Synthesizer | Dağınık bilgiden anlam çıkarır | Draws meaning out of scattered information |
| Operator | İşi tekrarlanabilir kılar | Makes the work repeatable |
| Challenger | Varsayımları sınar | Tests the assumptions |

Bu pratik bir çerçevedir, doğrulanmış bilimsel bir kişilik ölçeği değildir.
This is a practical framework, not a validated scientific personality scale.

- `test/arketip.ts`: puanlama, bağımsız çalışır / scoring, standalone
- `test/arketip.i18n.ts`: sorular ve karakter metinleri / questions and role texts
- `kavram/kavram.i18n.ts`: kavram sayfasının metinleri / concept page texts
- `*.tsx`, `*.css`: React + Next.js arayüzü / interface

`@/…` ile başlayan içe aktarmalar sitenin kendi koduna gider; arayüzü kendi projende kullanırken karşılıklarını yaz.
Imports starting with `@/…` point to the website's own code; replace them when you reuse the interface.

Testler / tests: `npx vitest run`

Fotoğraflar pakete ve lisansa dahil değildir. / Photographs are not included or licensed.

MIT License, Copyright (c) 2026 Mustafa İskender
