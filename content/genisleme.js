/* Deutschtraum — müfredat genişletmesi (özgün içerik).
   1) B1’e altı yeni ünite (19–24): dolaylı anlatım, edat alan sıfatlar ve isim-fiil kalıpları,
      metin bağlayıcıları ve sodass, lassen/algı fiilleri/çift mastar, kelime üretme, B1’in son parçaları.
   2) Mevcut ünitelere ek bölümler: mögen/möchte/gern (A1-07), nicht’in yeri (A1-09), es gibt (A1-11),
      Genitiv edatları ve resmî dil (B1-04), Passiv’in alternatifleri (B1-08), modal fiillerle tahmin ve Futur II (B1-13).
   Bu dosya data.js ve content/ekstra.js’ten SONRA, app.js’ten ÖNCE yüklenmelidir. */
(function () {
  var DA = window.DA, DXU = window.DXU = window.DXU || {}, DXX = window.DXX = window.DXX || {};
  if (!DA || !DA.levels || !DA.levels.B1) return;

  var STAGE = '5. Yazı Dili & İleri B1 (19–24)';
  var Q = function (id, question, options, correctIndex, explanation) { return { id: id, question: question, options: options, correctIndex: correctIndex, explanation: explanation }; };
  var R = function (cells, speakText) { return { cells: cells, speakText: speakText || '' }; };

  /* ================= 1) YENİ B1 ÜNİTELERİ ================= */
  var NEW_UNITS = [
    {
      id: 'b1-19', num: '19', stage: STAGE,
      title: 'Dolaylı Anlatım (Indirekte Rede) & Konjunktiv I',
      subtitle: 'Başkasının sözünü aktarmak: Er sagt, er sei krank. Haberlerde, resmî yazılarda ve sınav metinlerinde.',
      rule: 'Başkasının sözünü tarafsızca aktarırken Konjunktiv I kullanılır: mastar kökü + -e (er komme, er habe, er könne); sein düzensizdir: er sei, sie seien. Konjunktiv I biçimi şimdiki zamanla aynıysa (sie haben, wir kommen) Konjunktiv II veya würde kullanılır: sie hätten, sie würden kommen. Konuşma dilinde çoğunlukla dass + normal fiil ya da Konjunktiv II tercih edilir.',
      headers: ['Doğrudan söz', 'Dolaylı anlatım', 'Kural'],
      rows: [
        R(['„Ich bin krank.“', 'Er sagt, er sei krank.', 'sein → sei'], 'Er sagt, er sei krank.'),
        R(['„Ich habe keine Zeit.“', 'Sie sagt, sie habe keine Zeit.', 'haben → habe'], 'Sie sagt, sie habe keine Zeit.'),
        R(['„Wir kommen morgen.“', 'Sie sagen, sie kämen morgen.', 'kommen = Präsens → Konj. II'], 'Sie sagen, sie kämen morgen.'),
        R(['„Ich habe gearbeitet.“', 'Er sagt, er habe gearbeitet.', 'Geçmiş: habe/sei + P.II'], 'Er sagt, er habe gearbeitet.'),
        R(['„Kommst du mit?“', 'Sie fragt, ob ich mitkomme.', 'Evet/hayır sorusu → ob'], 'Sie fragt, ob ich mitkomme.'),
        R(['„Warte hier!“', 'Er sagt, ich solle hier warten.', 'Emir → sollen'], 'Er sagt, ich solle hier warten.')
      ],
      exampleDe: 'Der Minister erklärte, die Lage sei unter Kontrolle.',
      exampleTr: 'Bakan, durumun kontrol altında olduğunu açıkladı.',
      remember: 'Dolaylı anlatımda zamirler değişir: „Ich bin müde“ → Er sagt, ER sei müde. Konjunktiv I en çok er/sie/es biçiminde görülür; bu yüzden önce er sei, er habe, er werde, er könne, er müsse biçimlerini ezberleyin.',
      linkedVideoNos: [],
      questions: [
        Q('b1u19q1', '„Ich bin müde.“ → Er sagt, er ___ müde.', ['ist', 'sei', 'wäre', 'war'], 1, 'Tarafsız aktarımda sein’in Konjunktiv I biçimi: er sei.'),
        Q('b1u19q2', '„Ich habe Hunger.“ → Sie sagt, sie ___ Hunger.', ['habe', 'hat', 'hatte', 'haben'], 0, 'haben → er/sie habe (Konjunktiv I).'),
        Q('b1u19q3', '„Wir haben keine Zeit.“ → Sie sagen, sie ___ keine Zeit.', ['haben', 'habe', 'hätten', 'hatten'], 2, '„sie haben“ Konjunktiv I’de de „haben“dır, şimdiki zamandan ayırt edilemez. Bu yüzden Konjunktiv II kullanılır: hätten.'),
        Q('b1u19q4', '„Hast du heute Zeit?“ → Er fragt mich, ___ ich heute Zeit habe.', ['dass', 'ob', 'wenn', 'was'], 1, 'Soru kelimesi olmayan sorular dolaylı anlatımda ob ile aktarılır.'),
        Q('b1u19q5', '„Ruf mich an!“ → Sie sagt, ich ___ sie anrufen.', ['soll(e)', 'muss', 'würde', 'kann'], 0, 'Emir cümleleri sollen ile aktarılır: ich solle / ich soll.')
      ]
    },
    {
      id: 'b1-20', num: '20', stage: STAGE,
      title: 'Edat Alan Sıfatlar & İsim-Fiil Kalıpları',
      subtitle: 'stolz auf, zufrieden mit, interessiert an · eine Entscheidung treffen, zur Verfügung stehen',
      rule: 'Bazı sıfatlar sabit bir edatla kullanılır ve edat hangi hali istiyorsa o hal gelir: stolz auf + Akkusativ, zufrieden mit + Dativ. Edatın arkasından yan cümle gelecekse da(r)- + edat kullanılır: Ich bin stolz darauf, dass … İsim-fiil kalıplarında (Nomen-Verb-Verbindungen) anlamı isim taşır, fiil sadece bağlar: eine Entscheidung treffen = entscheiden. Bu kalıplar resmî ve yazılı dilde çok sık kullanılır.',
      headers: ['Kalıp', 'Hal / Anlam', 'Örnek'],
      rows: [
        R(['stolz auf', '+ Akk. · -den gurur duymak', 'Ich bin stolz auf meine Tochter.'], 'Ich bin stolz auf meine Tochter.'),
        R(['zufrieden mit', '+ Dat. · -den memnun', 'Wir sind mit dem Ergebnis zufrieden.'], 'Wir sind mit dem Ergebnis zufrieden.'),
        R(['interessiert an', '+ Dat. · -e ilgili', 'Sie ist an Kunst interessiert.'], 'Sie ist an Kunst interessiert.'),
        R(['gespannt auf', '+ Akk. · -i merak eden', 'Ich bin gespannt auf den Film.'], 'Ich bin gespannt auf den Film.'),
        R(['eine Entscheidung treffen', '= entscheiden · karar vermek', 'Wir müssen bald eine Entscheidung treffen.'], 'Wir müssen bald eine Entscheidung treffen.'),
        R(['zur Verfügung stehen', '= verfügbar sein · hizmete hazır olmak', 'Für Fragen stehe ich Ihnen gern zur Verfügung.'], 'Für Fragen stehe ich Ihnen gern zur Verfügung.')
      ],
      exampleDe: 'Ich bin sehr froh darüber, dass du die Prüfung bestanden hast.',
      exampleTr: 'Sınavı geçmene çok sevindim.',
      remember: 'Edat alan sıfatları hep kalıp olarak öğrenin: „stolz auf + A“, „zufrieden mit + D“. Kelime kartına yalnızca „stolz“ yazmak yetmez; edat ve hal olmadan cümle kuramazsınız.',
      linkedVideoNos: [],
      questions: [
        Q('b1u20q1', 'Ich bin stolz ___ meinen Sohn.', ['auf', 'mit', 'an', 'über'], 0, 'stolz auf + Akkusativ.'),
        Q('b1u20q2', 'Bist du ___ deiner neuen Wohnung zufrieden?', ['auf', 'mit', 'von', 'für'], 1, 'zufrieden mit + Dativ: mit deiner Wohnung.'),
        Q('b1u20q3', 'Er ist ___ interessiert, im Ausland zu arbeiten.', ['daran', 'darauf', 'damit', 'dafür'], 0, 'interessiert an → arkasından cümle gelince: daran.'),
        Q('b1u20q4', '„Kritik üben“ hangi fiille aynı anlamdadır?', ['kritisieren', 'üben', 'lernen', 'loben'], 0, 'Kritik üben = kritisieren (eleştirmek). Buradaki üben “alıştırma yapmak” anlamında değildir.'),
        Q('b1u20q5', 'Bitte ___ Sie mir Bescheid, wenn der Termin fest steht.', ['geben', 'machen', 'nehmen', 'stellen'], 0, 'Bescheid geben / Bescheid sagen = haber vermek.')
      ]
    },
    {
      id: 'b1-21', num: '21', stage: STAGE,
      title: 'Metni Bağlayan Kelimeler: außerdem, dennoch, folglich, stattdessen & sodass',
      subtitle: 'Yazma sınavında puan getiren bağlayıcılar: sıralama, ekleme, karşıtlık, sonuç ve alternatif.',
      rule: 'außerdem, zudem, dennoch, folglich, daher, stattdessen, anschließend, schließlich gibi bağlayıcı zarflar cümlenin başına (1. sıraya) gelir ve fiil hemen arkasından 2. sırada gelir: Dennoch gehe ich hin. sodass ise yan cümle bağlacıdır, fiil sona gider ve sonucu anlatır: Es regnete stark, sodass das Spiel abgesagt wurde. Vurgulu sonuç için so + sıfat … dass: Er war so müde, dass er sofort einschlief.',
      headers: ['İşlev', 'Bağlayıcı', 'Örnek'],
      rows: [
        R(['Sıralama', 'zunächst · dann · anschließend · schließlich', 'Zunächst lese ich den Text, anschließend schreibe ich die Antwort.'], 'Zunächst lese ich den Text, anschließend schreibe ich die Antwort.'),
        R(['Ekleme', 'außerdem · zudem · darüber hinaus', 'Die Wohnung ist günstig. Außerdem liegt sie zentral.'], 'Die Wohnung ist günstig. Außerdem liegt sie zentral.'),
        R(['Karşıtlık', 'dennoch · trotzdem · allerdings', 'Das Hotel war teuer. Dennoch waren wir zufrieden.'], 'Das Hotel war teuer. Dennoch waren wir zufrieden.'),
        R(['Sonuç (zarf)', 'folglich · daher · deshalb', 'Er hat nicht gelernt. Folglich hat er die Prüfung nicht bestanden.'], 'Er hat nicht gelernt. Folglich hat er die Prüfung nicht bestanden.'),
        R(['Sonuç (yan cümle)', 'sodass · so … dass', 'Der Zug hatte Verspätung, sodass ich zu spät kam.'], 'Der Zug hatte Verspätung, sodass ich zu spät kam.'),
        R(['Alternatif', 'stattdessen · im Gegensatz dazu', 'Ich fahre nicht mit dem Auto. Stattdessen nehme ich das Fahrrad.'], 'Ich fahre nicht mit dem Auto. Stattdessen nehme ich das Fahrrad.')
      ],
      exampleDe: 'Das Angebot ist interessant. Allerdings habe ich im Moment wenig Zeit, sodass ich erst nächsten Monat anfangen kann.',
      exampleTr: 'Teklif ilginç. Ancak şu an pek vaktim yok, bu yüzden ancak gelecek ay başlayabilirim.',
      remember: 'Zarf mı, bağlaç mı? deshalb/folglich/dennoch → 1. sıra + fiil 2. sırada. sodass/weil/obwohl → yan cümle, fiil sonda. und/aber/oder/denn/sondern → 0. sıra, sıralamayı değiştirmez.',
      linkedVideoNos: [],
      questions: [
        Q('b1u21q1', 'Es war kalt. Dennoch ___ wir im Meer geschwommen.', ['sind', 'wir sind', 'haben', 'ist'], 0, 'dennoch 1. sırada → çekimli fiil (sind) 2. sırada: Dennoch sind wir … geschwommen.'),
        Q('b1u21q2', 'Er hatte Fieber, ___ er nicht zur Arbeit gehen konnte.', ['deshalb', 'sodass', 'dennoch', 'außerdem'], 1, 'Fiil sonda (konnte) → yan cümle bağlacı gerekli: sodass.'),
        Q('b1u21q3', 'Wir fahren nicht nach Italien. ___ bleiben wir zu Hause.', ['Stattdessen', 'Sodass', 'Obwohl', 'Denn'], 0, 'stattdessen = onun yerine; 1. sırada, fiil 2. sırada.'),
        Q('b1u21q4', '„Die Miete ist niedrig. ___ ist die Lage sehr gut.“ (ekleme)', ['Außerdem', 'Dennoch', 'Folglich', 'Stattdessen'], 0, 'Ek bir artı söylüyoruz: außerdem / zudem.'),
        Q('b1u21q5', 'Hangisi doğru?', ['Er war so müde, dass er sofort eingeschlafen ist.', 'Er war so müde, dass ist er sofort eingeschlafen.', 'Er war müde so, dass er sofort eingeschlafen ist.'], 0, 'so + sıfat … dass + yan cümle (fiil sonda).')
      ]
    },
    {
      id: 'b1-22', num: '22', stage: STAGE,
      title: 'lassen, Algı Fiilleri & Çift Mastar (Ich habe nicht kommen können)',
      subtitle: 'Ich lasse mein Auto reparieren · Ich höre ihn singen · Ich habe das Auto reparieren lassen.',
      rule: 'lassen, sehen, hören, fühlen ve modal fiiller başka bir fiille birlikte kullanılınca o fiil zu almadan mastar halinde sona gider: Ich höre die Kinder lachen. Bu fiillerin Perfekt’inde Partizip II yerine mastar kullanılır (çift mastar / Ersatzinfinitiv): Ich habe nicht kommen können. Ich habe mein Handy reparieren lassen. Yan cümlede çekimli haben, iki mastarın ÖNÜNE geçer: …, weil ich nicht habe kommen können.',
      headers: ['Yapı', 'Präsens', 'Perfekt (çift mastar)'],
      rows: [
        R(['lassen (yaptırmak)', 'Ich lasse mir die Haare schneiden.', 'Ich habe mir die Haare schneiden lassen.'], 'Ich habe mir die Haare schneiden lassen.'),
        R(['hören + mastar', 'Ich höre ihn singen.', 'Ich habe ihn singen hören.'], 'Ich habe ihn singen hören.'),
        R(['sehen + mastar', 'Wir sehen die Kinder spielen.', 'Wir haben die Kinder spielen sehen.'], 'Wir haben die Kinder spielen sehen.'),
        R(['Modal fiil', 'Ich kann nicht kommen.', 'Ich habe nicht kommen können.'], 'Ich habe nicht kommen können.'),
        R(['Yan cümle', '…, weil ich arbeiten muss.', '…, weil ich habe arbeiten müssen.'], 'Ich war nicht da, weil ich habe arbeiten müssen.'),
        R(['gehen / bleiben + mastar', 'Ich gehe einkaufen.', 'Ich bin einkaufen gegangen.'], 'Ich bin einkaufen gegangen.')
      ],
      exampleDe: 'Gestern habe ich leider nicht kommen können, weil ich mein Auto in die Werkstatt habe bringen müssen.',
      exampleTr: 'Dün maalesef gelemedim, çünkü arabamı tamirhaneye götürmem gerekti.',
      remember: 'Konuşmada modal fiillerin geçmişi için çoğunlukla Präteritum kullanılır: Ich konnte nicht kommen. Çift mastarı (Ich habe nicht kommen können) ise okurken ve dinlerken tanımanız şarttır; Goethe B1 metinlerinde sık çıkar.',
      linkedVideoNos: [],
      questions: [
        Q('b1u22q1', 'Ich ___ mein Fahrrad reparieren. (Tamircide yaptırıyorum.)', ['lasse', 'mache', 'habe', 'werde'], 0, 'Bir işi başkasına yaptırmak: lassen + mastar.'),
        Q('b1u22q2', 'Gestern habe ich nicht arbeiten ___.', ['gekonnt', 'können', 'konnte', 'kann'], 1, 'Modal fiil başka bir mastarla Perfekt’te mastar halinde kalır: habe … arbeiten können.'),
        Q('b1u22q3', 'Ich höre den Nachbarn Klavier ___.', ['spielen', 'zu spielen', 'gespielt', 'spielt'], 0, 'Algı fiillerinden sonra zu almayan mastar gelir.'),
        Q('b1u22q4', 'Yan cümle: Sie ist traurig, weil sie nicht ___ .', ['hat kommen dürfen', 'kommen dürfen hat', 'kommen hat dürfen', 'hat gedurft kommen'], 0, 'Çift mastarlı yan cümlede çekimli haben iki mastarın önüne geçer.'),
        Q('b1u22q5', 'Wir haben ein neues Haus bauen ___.', ['lassen', 'gelassen', 'lässt', 'zu lassen'], 0, 'lassen + başka mastar → Perfekt’te de lassen (çift mastar).')
      ]
    },
    {
      id: 'b1-23', num: '23', stage: STAGE,
      title: 'Kelime Üretme: -ung, -heit, -keit, -schaft, -bar, -los, -lich, un-',
      subtitle: 'Bir kelimeyi bilen on kelime bilir: isim, sıfat ve birleşik kelime yapma kuralları ve artikel ipuçları.',
      rule: 'Ek, kelimenin türünü ve çoğu zaman artikelini belirler. -ung, -heit, -keit, -schaft, -ion ile biten isimler daima die’dir. -chen ve -lein (küçültme) ile isim olarak kullanılan mastarlar (das Essen) daima das’tır. -bar “-ebilir”, -los “-siz”, un- ise “değil / -siz” anlamı katar. Birleşik isimlerde artikeli son kelime belirler: das Haus + die Tür → die Haustür.',
      headers: ['Ek', 'Kural', 'Örnek'],
      rows: [
        R(['-ung', 'fiil → isim, daima die', 'wohnen → die Wohnung, entscheiden → die Entscheidung'], 'die Entscheidung'),
        R(['-heit / -keit', 'sıfat → isim, daima die', 'frei → die Freiheit, möglich → die Möglichkeit'], 'die Möglichkeit'),
        R(['-schaft', 'grup / ilişki, daima die', 'der Freund → die Freundschaft'], 'die Freundschaft'),
        R(['-bar', '“-ebilir”', 'lesen → lesbar, machen → machbar, essen → essbar'], 'Das ist machbar.'),
        R(['-los / un-', '“-siz” / “değil”', 'die Arbeit → arbeitslos · möglich → unmöglich'], 'Das ist unmöglich.'),
        R(['Birleşik isim', 'son kelimenin artikeli', 'die Arbeit + der Platz → der Arbeitsplatz'], 'der Arbeitsplatz')
      ],
      exampleDe: 'Die Lösung war einfach, aber die Umsetzung war fast unmöglich.',
      exampleTr: 'Çözüm basitti ama uygulanması neredeyse imkânsızdı.',
      remember: 'Artikel kestirmesi: -ung, -heit, -keit, -schaft, -ion, -tät → die. -chen, -lein, -ment, -um ve isim olan mastar → das. -er (meslek/alet), -ismus, -ling → çoğunlukla der.',
      linkedVideoNos: [],
      questions: [
        Q('b1u23q1', 'Hangisinin artikeli die’dir?', ['Freundlichkeit', 'Mädchen', 'Essen', 'Lehrer'], 0, '-keit ile biten isimler daima die’dir.'),
        Q('b1u23q2', 'Bu su içilebilir: Das Wasser ist ___.', ['trinkbar', 'trinklos', 'untrinken', 'trinkung'], 0, '-bar = -ebilir: trinkbar.'),
        Q('b1u23q3', 'Kein Geld kosten = ___', ['kostenlos', 'kostbar', 'unkosten', 'kostenheit'], 0, '-los = -siz: kostenlos (ücretsiz). kostbar ise “değerli” demektir.'),
        Q('b1u23q4', 'das Kind + der Garten → ___ Kindergarten', ['der', 'das', 'die', 'den'], 0, 'Birleşik isimde artikeli son kelime (der Garten) belirler.'),
        Q('b1u23q5', '„bezahlen“ fiilinden isim: ___ Bezahlung', ['die', 'der', 'das', '—'], 0, '-ung ile biten isimler daima die’dir.')
      ]
    },
    {
      id: 'b1-24', num: '24', stage: STAGE,
      title: 'B1’in Son Parçaları: was für ein, beide, hin/her, der/die/das (işaret) & irgend-',
      subtitle: 'Küçük ama her gün duyduğunuz yapılar: Was für ein Auto? · beide · Komm her! · Den kenne ich. · irgendwo',
      rule: 'was für ein? “ne tür bir?” diye sorar; ein, cümledeki hale göre çekimlenir, çoğulda ein düşer: Was für Bücher liest du? welcher? ise belli seçenekler arasından seçer. beide “ikisi de” demektir: beide Kinder, die beiden Kinder; şey için beides. her konuşana doğru, hin konuşandan uzağa hareketi gösterir: Komm her! Geh hin! Konuşmada der/die/das tek başına zamir gibi kullanılır ve vurgulanır: Den kenne ich. irgend- belirsizlik katar: irgendwo, irgendwann, irgendjemand, irgendwas.',
      headers: ['Yapı', 'Anlamı', 'Örnek'],
      rows: [
        R(['was für ein …?', 'ne tür bir …?', 'Was für ein Auto hast du? – Ein kleines.'], 'Was für ein Auto hast du?'),
        R(['Was für ein …!', 'ne … ! (ünlem)', 'Was für ein schöner Tag!'], 'Was für ein schöner Tag!'),
        R(['beide / beides', 'ikisi de', 'Beide Wohnungen sind schön. – Ich nehme beides.'], 'Beide Wohnungen sind schön.'),
        R(['her / hin', 'buraya / oraya', 'Komm her! · Wo gehst du hin?'], 'Komm her! Wo gehst du hin?'),
        R(['der / die / das (işaret)', 'o, bu (vurgulu)', 'Kennst du Tom? – Ja, den kenne ich gut.'], 'Ja, den kenne ich gut.'),
        R(['irgend-', 'herhangi bir, bir yer/zaman', 'Ich habe meinen Schlüssel irgendwo verloren.'], 'Ich habe meinen Schlüssel irgendwo verloren.')
      ],
      exampleDe: 'Was für einen Laptop suchst du? – Irgendeinen, Hauptsache, er ist leicht.',
      exampleTr: 'Nasıl bir dizüstü bilgisayar arıyorsun? – Herhangi biri olur, yeter ki hafif olsun.',
      remember: 'was für ein içindeki “für” edat gibi davranmaz; hali cümledeki görev belirler: Was für einen Film (Akk.) siehst du? · Mit was für einem Bus (Dat.) fährst du?',
      linkedVideoNos: [],
      questions: [
        Q('b1u24q1', '___ Musik hörst du gern? – Jazz und Pop.', ['Was für', 'Was für eine', 'Welcher', 'Wie'], 0, 'Musik sayılamaz isim; was für (ein’siz) kullanılır.'),
        Q('b1u24q2', 'Was für ___ Wagen fährst du? (der Wagen, Akkusativ)', ['einen', 'ein', 'einem', 'eines'], 0, 'fahren Akkusativ ister ve Wagen erildir: einen.'),
        Q('b1u24q3', 'Kaffee oder Tee? – Ich trinke ___.', ['beides', 'beide', 'beiden', 'beider'], 0, 'İki şeyi birlikte kastederken tekil nötr: beides.'),
        Q('b1u24q4', 'Annem odaya sesleniyor: „Kommt sofort ___!“', ['her', 'hin', 'weg', 'ab'], 0, 'Konuşana doğru hareket: her.'),
        Q('b1u24q5', 'Kennst du Frau Weber? – Ja, ___ kenne ich.', ['die', 'den', 'das', 'der'], 0, 'Frau Weber dişil, kennen Akkusativ ister: die.')
      ]
    }
  ];
  NEW_UNITS.forEach(function (u) { if (!DA.levels.B1.units.some(function (x) { return x.num === u.num; })) DA.levels.B1.units.push(u); });

  /* ---- yeni ünitelerin ayrıntılı anlatımı (l), örnekler (e), sık hatalar (m), ek sorular (q), kelimeler (v) ---- */
  Object.assign(DXU, {
    'b1-19': {
      l: [
        ['Neden dolaylı anlatım?', 'Türkçede “dediğine göre hastaymış” deriz; “-miş” eki sözün bize ait olmadığını gösterir. Almancada bu işi Konjunktiv I yapar: Er sagt, er sei krank. Böylece aktaran kişi, söylenenin doğru olup olmadığı konusunda taraf tutmaz. Haberlerde, gazete yazılarında, resmî tutanaklarda ve sınav okuma metinlerinde çok sık görülür.'],
        ['Konjunktiv I nasıl yapılır?', 'Mastarın kökü alınır ve -e eki eklenir: kommen → er komme, haben → er habe, können → er könne, müssen → er müsse, werden → er werde, wissen → er wisse. Tek büyük düzensiz fiil sein’dir: ich sei, du sei(e)st, er sei, wir seien, ihr seiet, sie seien. Pratikte en çok er/sie/es biçimi kullanılır.'],
        ['Biçim şimdiki zamanla aynıysa', 'ich komme, wir kommen, sie haben gibi Konjunktiv I biçimleri şimdiki zamanla aynıdır. Bu durumda dolaylı anlatım belli olmaz, o yüzden Konjunktiv II’ye geçilir: Sie sagen, sie hätten keine Zeit. Konjunktiv II de şimdiki zamana benziyorsa würde + mastar kullanılır: Sie sagen, sie würden morgen anrufen.'],
        ['Geçmiş, soru ve emir', 'Geçmiş: habe/sei + Partizip II → Er sagt, er habe gestern gearbeitet / er sei nach Berlin gefahren. Soru: W-sorusu aynen kalır, evet/hayır sorusu ob ile → Sie fragt, wann der Zug komme / ob ich Zeit habe. Emir: sollen ile → Er sagt, ich solle warten. Kibar rica: mögen ile → Sie bittet, man möge leise sein.'],
        ['Konuşmada ne yapılır?', 'Günlük konuşmada Konjunktiv I az kullanılır. Onun yerine dass + normal fiil (Er hat gesagt, dass er krank ist) veya Konjunktiv II (Er hat gesagt, er wäre krank) tercih edilir. B1’de Konjunktiv I’i okurken anlamanız ve sein/haben biçimlerini kullanabilmeniz yeterlidir.']
      ],
      e: [
        ['Sie sagt, sie sei schon seit drei Jahren in Deutschland.', 'Üç yıldır Almanya’da olduğunu söylüyor.'],
        ['Laut Polizei sei niemand verletzt worden.', 'Polisin açıklamasına göre kimse yaralanmamış.'],
        ['Der Chef meint, das Projekt müsse bis Freitag fertig sein.', 'Şef, projenin cumaya kadar bitmesi gerektiğini düşünüyor.'],
        ['Mein Vermieter behauptet, er habe die Heizung repariert.', 'Ev sahibim kaloriferi tamir ettiğini iddia ediyor.'],
        ['Er fragte, wo der Bahnhof sei.', 'Garın nerede olduğunu sordu.'],
        ['Die Ärztin sagte, ich solle mehr Wasser trinken.', 'Doktor daha çok su içmem gerektiğini söyledi.'],
        ['Die Kunden sagen, sie hätten die Ware nicht bekommen.', 'Müşteriler malı almadıklarını söylüyor.'],
        ['Er hat gesagt, dass er später kommt.', 'Daha sonra geleceğini söyledi. (konuşma dili)']
      ],
      m: [
        ['Er sagt, ich bin krank.', 'Er sagt, er sei krank.', 'Aktarırken zamir değişir: konuşan “ich” derse aktarımda “er/sie” olur.'],
        ['Sie sagen, sie haben keine Zeit. (yazı dili)', 'Sie sagen, sie hätten keine Zeit.', '“sie haben” Konjunktiv I’de de aynıdır; ayırt etmek için Konjunktiv II kullanılır.'],
        ['Er fragt, dass ich Zeit habe.', 'Er fragt, ob ich Zeit habe.', 'Evet/hayır soruları dass ile değil ob ile aktarılır.']
      ],
      q: [
        ['„Ich kann heute nicht kommen.“ → Er sagt, er ___ heute nicht kommen.', ['könne', 'kann', 'konnte', 'könnte'], 0, 'können → er könne (Konjunktiv I).'],
        ['„Ich bin gestern angekommen.“ → Sie sagt, sie ___ gestern angekommen.', ['sei', 'habe', 'ist', 'wäre gewesen'], 0, 'ankommen Perfekt’i sein ile yapılır → sei angekommen.'],
        ['„Wo wohnst du?“ → Er fragt mich, wo ich ___.', ['wohne', 'wohnst', 'ob wohne', 'wohnen'], 0, 'W-sorusu korunur, fiil sona gider, zamir ich olur: wo ich wohne.'],
        ['Hangi cümle tarafsız bir haber dilidir?', ['Der Sprecher sagte, die Verhandlungen seien gescheitert.', 'Der Sprecher sagte, die Verhandlungen sind gescheitert, klar.', 'Die Verhandlungen scheitern, sagte er gern.'], 0, 'Haberlerde Konjunktiv I: seien gescheitert.']
      ],
      v: [['die', 'Aussage', 'die Aussagen', 'ifade, beyan'], ['', 'behaupten', '', 'iddia etmek'], ['', 'erklären', '', 'açıklamak'], ['', 'berichten', '', 'haber vermek, aktarmak'], ['', 'betonen', '', 'vurgulamak'], ['die', 'Nachricht', 'die Nachrichten', 'haber'], ['der', 'Sprecher', 'die Sprecher', 'sözcü'], ['', 'laut (+ Dat.)', '', '-e göre'], ['das', 'Gerücht', 'die Gerüchte', 'söylenti'], ['', 'angeblich', '', 'iddiaya göre, güya']]
    },
    'b1-20': {
      l: [
        ['Sıfat + edat bir paket', 'Türkçede “-den memnun”, “-e ilgili”, “-den korkan” deriz; ek sıfata göre değişir. Almancada da her sıfatın kendi edatı vardır ve bu edat değişmez: zufrieden mit, stolz auf, interessiert an. Edat hangi hali istiyorsa o hal gelir: mit + Dativ (mit dem Ergebnis), auf + Akkusativ (auf meinen Sohn).'],
        ['En sık edat alan sıfatlar', 'auf + Akk.: stolz, gespannt (merakla bekleyen), neidisch / eifersüchtig (kıskanç), neugierig, wütend (kızgın). an + Dat.: interessiert, beteiligt (katılan), schuld (suçlu). mit + Dat.: zufrieden, einverstanden (razı), verheiratet, befreundet, fertig (bitirmiş). von + Dat.: abhängig (bağımlı), begeistert (hayran), enttäuscht (hayal kırıklığına uğramış), überzeugt (ikna olmuş). für + Akk.: verantwortlich, zuständig (yetkili), bekannt (ile tanınan). über + Akk.: froh, glücklich, traurig, überrascht. zu + Dat.: bereit (hazır), fähig (muktedir), freundlich.'],
        ['Arkasından cümle gelirse: da(r)-', 'Edatın nesnesi bir isim değil de bütün bir cümleyse da(r)- + edat kullanılır: Ich bin stolz darauf, dass ich die Prüfung bestanden habe. Ich bin bereit dazu, mehr zu arbeiten. Soru sorarken wo(r)- + edat (eşya) veya edat + wen/wem (kişi): Worauf bist du gespannt? Auf wen bist du stolz?'],
        ['İsim-fiil kalıpları (Nomen-Verb-Verbindungen)', 'Bu kalıplarda asıl anlamı isim taşır; fiil (treffen, stellen, nehmen, stehen, bringen, kommen) anlamını kaybeder. eine Entscheidung treffen = entscheiden, eine Frage stellen = fragen, einen Antrag stellen = beantragen, Kritik üben = kritisieren, Rücksicht nehmen auf = berücksichtigen, in Frage kommen = mümkün olmak, zur Verfügung stehen = hazır/kullanılabilir olmak, Bescheid geben/sagen = haber vermek, eine Rolle spielen = rol oynamak, Verantwortung übernehmen = sorumluluk almak.'],
        ['Neden önemli?', 'Resmî e-postalarda, iş yazışmalarında ve Goethe B1 Schreiben 3’te bu kalıplar metni hemen daha profesyonel gösterir: “Für Rückfragen stehe ich Ihnen gern zur Verfügung.” Kalıbı tek tek kelimelerden çevirmeye çalışmayın; bütün olarak ezberleyin.']
      ],
      e: [
        ['Meine Eltern sind sehr stolz auf mich.', 'Ailem benimle çok gurur duyuyor.'],
        ['Bist du mit dem Vorschlag einverstanden?', 'Öneriye razı mısın?'],
        ['Ich bin gespannt darauf, wie die Geschichte endet.', 'Hikâyenin nasıl biteceğini merak ediyorum.'],
        ['Wer ist für die Organisation zuständig?', 'Organizasyondan kim sorumlu?'],
        ['Sie ist von ihrer neuen Arbeit begeistert.', 'Yeni işine hayran.'],
        ['Ich möchte einen Antrag auf Elterngeld stellen.', 'Ebeveyn parası için başvuru yapmak istiyorum.'],
        ['Bitte nehmen Sie Rücksicht auf die Nachbarn.', 'Lütfen komşulara saygı gösterin.'],
        ['Diese Wohnung kommt für uns leider nicht in Frage.', 'Bu daire bizim için maalesef söz konusu değil.']
      ],
      m: [
        ['Ich bin stolz von dir.', 'Ich bin stolz auf dich.', 'Türkçedeki “-den gurur” ile karıştırılır; Almancada stolz auf + Akkusativ.'],
        ['Ich bin interessiert für Musik.', 'Ich interessiere mich für Musik. / Ich bin an Musik interessiert.', 'Fiil “sich interessieren für”, sıfat ise “interessiert an + Dativ”.'],
        ['Ich mache eine Entscheidung.', 'Ich treffe eine Entscheidung.', 'İngilizcedeki “make a decision” kalıbı Almancaya aktarılmaz.']
      ],
      q: [
        ['Ich bin ___ meinem Chef enttäuscht.', ['von', 'über', 'auf', 'an'], 0, 'enttäuscht von + Dativ.'],
        ['Wir sind froh ___, dass alles geklappt hat.', ['darüber', 'davon', 'damit', 'daran'], 0, 'froh über → cümleyle: darüber.'],
        ['„eine Frage stellen“ = ?', ['fragen', 'antworten', 'stellen', 'legen'], 0, 'İsim-fiil kalıbı: eine Frage stellen = fragen.'],
        ['___ bist du so neugierig? (eşya için soru)', ['Worauf', 'Auf was für', 'Wofür', 'Woran'], 0, 'neugierig auf → wo(r) + auf = worauf.']
      ],
      v: [['', 'stolz auf (+ Akk.)', '', '-den gurur duyan'], ['', 'zufrieden mit (+ Dat.)', '', '-den memnun'], ['', 'einverstanden mit (+ Dat.)', '', '-e razı'], ['', 'abhängig von (+ Dat.)', '', '-e bağlı, bağımlı'], ['', 'zuständig für (+ Akk.)', '', '-den sorumlu, yetkili'], ['', 'gespannt auf (+ Akk.)', '', '-i merakla bekleyen'], ['', 'begeistert von (+ Dat.)', '', '-e hayran'], ['die', 'Entscheidung', 'die Entscheidungen', 'karar'], ['der', 'Antrag', 'die Anträge', 'başvuru, dilekçe'], ['die', 'Verfügung', '—', 'kullanım, emir (zur Verfügung stehen)'], ['die', 'Rücksicht', '—', 'saygı, dikkate alma'], ['der', 'Bescheid', 'die Bescheide', 'haber; resmî karar yazısı']]
    },
    'b1-21': {
      l: [
        ['Üç farklı bağlayıcı türü', 'Almancada iki cümleyi bağlayan kelimeler üç gruba ayrılır ve fiilin yeri gruba göre değişir. 1) und, aber, oder, denn, sondern: 0. sıradadır, sıralamayı değiştirmez. 2) Bağlayıcı zarflar (deshalb, trotzdem, außerdem, dennoch, folglich, stattdessen…): 1. sırayı doldurur, fiil hemen arkadan gelir. 3) Yan cümle bağlaçları (weil, obwohl, dass, sodass…): fiili cümlenin sonuna gönderir.'],
        ['Ekleme ve sıralama', 'außerdem, zudem, darüber hinaus “ayrıca, üstelik” anlamındadır. Bir metni düzenlemek için zunächst / zuerst (önce), dann / danach / anschließend (sonra), schließlich / zum Schluss (son olarak) kullanılır. Forumlarda görüş yazarken: Zunächst möchte ich sagen, dass … Außerdem … Schließlich …'],
        ['Karşıtlık: dennoch, allerdings, im Gegensatz dazu', 'dennoch, trotzdem ile aynıdır ama daha yazı dilidir: Es war teuer. Dennoch haben wir es gekauft. allerdings “ancak, yalnız” anlamında yumuşak bir itiraz katar ve cümlenin ortasında da durabilir: Das Zimmer ist schön, allerdings ist es etwas laut. im Gegensatz dazu “buna karşın” iki şeyi karşılaştırır.'],
        ['Sonuç: folglich, daher, sodass', 'folglich ve daher, deshalb gibi 1. sırada kullanılır: Er war krank. Daher konnte er nicht kommen. sodass ise yan cümle başlatır ve sonucu bir önceki olaya bağlar: Er war krank, sodass er nicht kommen konnte. Sonucu vurgulamak için so + sıfat/zarf ana cümlede, dass yan cümlede: Es war so laut, dass ich nichts verstanden habe.'],
        ['Alternatif: stattdessen ve (an)statt … zu', 'stattdessen “onun yerine” anlamında bir zarftır: Ich habe keine Zeit für Sport. Stattdessen gehe ich zu Fuß zur Arbeit. Aynı fikri tek cümlede (an)statt … zu ile de söyleyebilirsiniz: Statt Auto zu fahren, gehe ich zu Fuß.']
      ],
      e: [
        ['Das Wetter war schlecht. Trotzdem sind wir wandern gegangen.', 'Hava kötüydü. Yine de yürüyüşe çıktık.'],
        ['Die Wohnung ist hell und ruhig. Darüber hinaus ist sie gut angebunden.', 'Daire aydınlık ve sakin. Üstelik ulaşımı da iyi.'],
        ['Der Kurs ist voll, sodass Sie sich erst im Frühling anmelden können.', 'Kurs dolu, bu yüzden ancak baharda kayıt olabilirsiniz.'],
        ['Ich war so nervös, dass ich meinen Namen vergessen habe.', 'O kadar gergindim ki adımı unuttum.'],
        ['Die Firma hat viele Kunden verloren. Folglich musste sie Personal abbauen.', 'Şirket birçok müşteri kaybetti. Sonuç olarak personel azaltmak zorunda kaldı.'],
        ['In der Stadt ist es laut. Auf dem Land ist es im Gegensatz dazu sehr ruhig.', 'Şehirde gürültü var. Kırsalda ise buna karşın çok sakin.'],
        ['Ich esse kein Fleisch mehr. Stattdessen koche ich viel Gemüse.', 'Artık et yemiyorum. Onun yerine çok sebze pişiriyorum.'],
        ['Zum Schluss möchte ich mich für Ihre Aufmerksamkeit bedanken.', 'Son olarak ilginiz için teşekkür etmek istiyorum.']
      ],
      m: [
        ['Dennoch wir sind gefahren.', 'Dennoch sind wir gefahren.', 'Bağlayıcı zarf 1. sırayı doldurur; çekimli fiil 2. sıraya, özne arkasına geçer.'],
        ['Es regnete, deshalb das Spiel wurde abgesagt.', 'Es regnete, deshalb wurde das Spiel abgesagt. / …, sodass das Spiel abgesagt wurde.', 'deshalb’tan sonra fiil 2. sırada; sodass’tan sonra fiil sonda.'],
        ['Er war müde, sodass er ging nach Hause.', 'Er war müde, sodass er nach Hause ging.', 'sodass yan cümle bağlacıdır: çekimli fiil sona gider.']
      ],
      q: [
        ['Der Bus kam nicht. ___ bin ich zu Fuß gegangen.', ['Stattdessen', 'Sodass', 'Obwohl', 'Aber'], 0, 'stattdessen + fiil 2. sırada (bin).'],
        ['Hangisi yan cümle bağlacıdır?', ['sodass', 'folglich', 'außerdem', 'dennoch'], 0, 'sodass fiili sona gönderir; diğerleri zarftır.'],
        ['Die Musik war ___ laut, ___ wir nicht schlafen konnten.', ['so … dass', 'sodass … dass', 'zu … dass', 'so … sodass'], 0, 'so + sıfat … dass.'],
        ['Görüş yazısında son paragrafa en uygun başlangıç hangisi?', ['Zusammenfassend lässt sich sagen, dass …', 'Zunächst möchte ich …', 'Außerdem …'], 0, 'Özet/sonuç için: Zusammenfassend / Abschließend / Zum Schluss.']
      ],
      v: [['', 'außerdem', '', 'ayrıca'], ['', 'darüber hinaus', '', 'üstelik'], ['', 'dennoch', '', 'yine de'], ['', 'allerdings', '', 'ancak, yalnız'], ['', 'folglich', '', 'sonuç olarak'], ['', 'daher', '', 'bu nedenle'], ['', 'stattdessen', '', 'onun yerine'], ['', 'sodass', '', '-ecek şekilde, böylece'], ['', 'anschließend', '', 'ardından'], ['', 'schließlich', '', 'sonunda, nihayet'], ['', 'im Gegensatz dazu', '', 'buna karşın'], ['', 'zusammenfassend', '', 'özetle']]
    },
    'b1-22': {
      l: [
        ['lassen’in üç anlamı', '1) Yaptırmak: Ich lasse mein Auto reparieren (Arabamı tamir ettiriyorum). 2) İzin vermek: Meine Eltern lassen mich nicht allein reisen (Ailem yalnız seyahat etmeme izin vermiyor). 3) Bırakmak: Ich lasse den Schlüssel zu Hause / Lass mich in Ruhe! Kendi bedenimizle ilgili işlerde dönüşlü Dativ zamiri gelir: Ich lasse mir die Haare schneiden.'],
        ['Algı fiilleri: sehen, hören, fühlen, spüren', 'Birinin bir şey yaptığını gördüğümüzü veya duyduğumuzu anlatırken: algı fiili + Akkusativ kişi + zu almayan mastar (sonda). Ich sehe den Bus kommen. Wir hören die Nachbarn streiten. Ich spüre mein Herz schlagen. Türkçedeki “otobüsün geldiğini görüyorum” yapısı burada tek cümle olur.'],
        ['gehen, bleiben, lernen + mastar', 'Bu fiillerden sonra da zu kullanılmaz: Wir gehen schwimmen / essen / einkaufen. Bleiben Sie bitte sitzen! Mein Sohn lernt Fahrrad fahren.'],
        ['Çift mastar (Ersatzinfinitiv)', 'Modal fiiller, lassen ve (çoğunlukla) sehen/hören başka bir mastarla birlikte Perfekt’e girdiğinde Partizip II yerine mastar biçiminde kalır: Ich habe nicht kommen können (gekonnt değil). Er hat das Paket abholen lassen. Ich habe ihn kommen sehen. Yardımcı fiil her zaman haben’dir.'],
        ['Yan cümlede sıralama', 'Normalde çekimli fiil yan cümlenin en sonuna gider. Çift mastarda ise çekimli haben iki mastarın önünde durur: …, dass ich gestern nicht habe kommen können. …, weil er sein Auto hat reparieren lassen. Konuşmada bu karmaşıklıktan kaçmak için çoğunlukla Präteritum kullanılır: …, weil ich nicht kommen konnte.']
      ],
      e: [
        ['Ich lasse meine Wohnung renovieren.', 'Dairemi tadilat ettiriyorum.'],
        ['Lass mich bitte ausreden!', 'Lütfen sözümü bitirmeme izin ver!'],
        ['Hast du die Kinder draußen spielen hören?', 'Çocukların dışarıda oynadığını duydun mu?'],
        ['Ich habe dich gestern im Park laufen sehen.', 'Dün seni parkta koşarken gördüm.'],
        ['Wir haben lange warten müssen.', 'Uzun süre beklemek zorunda kaldık.'],
        ['Sie hat sich beim Arzt untersuchen lassen.', 'Doktorda kendini muayene ettirdi.'],
        ['Es tut mir leid, dass ich nicht habe anrufen können.', 'Arayamadığım için üzgünüm.'],
        ['Am Samstag gehen wir tanzen.', 'Cumartesi dansa gidiyoruz.']
      ],
      m: [
        ['Ich habe nicht kommen gekonnt.', 'Ich habe nicht kommen können.', 'Başka mastarla birlikte modal fiil Perfekt’te mastar halinde kalır.'],
        ['Ich mache mein Auto reparieren.', 'Ich lasse mein Auto reparieren.', 'Türkçedeki “-dirmek/-tirmek” anlamı machen ile değil lassen ile kurulur.'],
        ['…, weil ich nicht kommen können habe.', '…, weil ich nicht habe kommen können.', 'Çift mastarlı yan cümlede haben iki mastarın önüne geçer.']
      ],
      q: [
        ['Ich ___ mir morgen die Zähne reinigen. (dişçide)', ['lasse', 'mache', 'werde lassen', 'bin'], 0, 'Yaptırmak: lassen.'],
        ['Er hat seine Frau lachen ___.', ['hören', 'gehört', 'zu hören', 'hört'], 0, 'Algı fiili + mastar → Perfekt’te çift mastar: lachen hören.'],
        ['Wir ___ heute Abend essen. (dışarıda yemek)', ['gehen', 'gehen zu', 'lassen zu', 'sind'], 0, 'gehen + mastar (zu yok).'],
        ['Hangisi doğru?', ['Er hat das Formular nicht ausfüllen müssen.', 'Er hat das Formular nicht ausfüllen gemusst.', 'Er hat das Formular nicht müssen ausfüllen.'], 0, 'Ana cümlede çift mastar en sonda: ausfüllen müssen.']
      ],
      v: [['', 'lassen', '', 'yaptırmak, izin vermek, bırakmak'], ['', 'reparieren lassen', '', 'tamir ettirmek'], ['', 'sich untersuchen lassen', '', 'muayene olmak'], ['', 'ausreden lassen', '', 'sözünü bitirmesine izin vermek'], ['', 'hören', '', 'duymak'], ['', 'spüren', '', 'hissetmek'], ['die', 'Werkstatt', 'die Werkstätten', 'tamirhane, atölye'], ['der', 'Friseur', 'die Friseure', 'kuaför'], ['', 'abholen lassen', '', 'aldırmak (birine teslim aldırmak)'], ['', 'sitzen bleiben', '', 'oturmaya devam etmek']]
    },
    'b1-23': {
      l: [
        ['Fiilden isim: -ung ve mastar', 'Birçok fiilin kökü -ung ile dişil isme dönüşür: wohnen → die Wohnung, erklären → die Erklärung, bestellen → die Bestellung, sich bewerben → die Bewerbung. Mastarın kendisi de büyük harfle yazılınca isim olur ve daima das alır: das Essen, das Lesen, das Autofahren. Bazı fiillerin kısa isimleri vardır ve çoğu eril olur: anfangen → der Anfang, besuchen → der Besuch, fliegen → der Flug.'],
        ['Sıfattan isim: -heit, -keit, -igkeit', 'Sıfatlara -heit veya -keit eklenince soyut dişil isimler oluşur: krank → die Krankheit, frei → die Freiheit, sicher → die Sicherheit, möglich → die Möglichkeit, freundlich → die Freundlichkeit, schnell → die Geschwindigkeit. Kaba kural: -lich, -ig, -bar, -sam ile biten sıfatlar -keit alır.'],
        ['Kişi ve grup: -er, -in, -schaft, -chen', '-er fiilden kişi veya alet yapar ve erildir: lehren → der Lehrer, fahren → der Fahrer, der Drucker (yazıcı). Dişil hali -in: die Lehrerin. -schaft bir grup ya da ilişkiyi anlatır, dişildir: die Freundschaft, die Mannschaft, die Nachbarschaft. -chen ve -lein küçültür, daima das’tır ve çoğu zaman Umlaut getirir: das Haus → das Häuschen.'],
        ['Sıfat yapan ekler', '-bar “-ebilir”: lesbar, machbar, erreichbar. -los “-siz”: arbeitslos, kostenlos, hoffnungslos. -voll “-li, dolu”: sinnvoll, hoffnungsvoll. -frei “-siz” (iyi anlamda): zuckerfrei, rauchfrei. -lich ve -ig “-li / -sel”: täglich, freundlich, sonnig, lustig. -isch: praktisch, typisch, türkisch. un- olumsuz yapar: unmöglich, unbekannt, unzufrieden.'],
        ['Birleşik isimler', 'Almanca isimleri art arda ekleyerek yeni isimler yapar. Artikeli ve çoğulu her zaman SON kelime belirler: das Haus + die Tür = die Haustür, die Kinder + der Garten = der Kindergarten. Araya bazen -s- veya -n- girer: der Arbeitsplatz, die Lebensmittel, die Straßenbahn. Uzun bir kelimeyi anlamak için sondan başa doğru okuyun: Krankenversicherungskarte = Karte (kart) ← Versicherung (sigorta) ← krank (hasta) → sağlık sigortası kartı.']
      ],
      e: [
        ['Die Anmeldung ist online möglich.', 'Kayıt internetten yapılabilir.'],
        ['Gesundheit ist wichtiger als Geld.', 'Sağlık paradan daha önemlidir.'],
        ['Unsere Freundschaft ist mir sehr wichtig.', 'Arkadaşlığımız benim için çok önemli.'],
        ['Der Eintritt ist für Kinder kostenlos.', 'Giriş çocuklar için ücretsiz.'],
        ['Ist das Ziel mit dem Bus erreichbar?', 'Hedefe otobüsle ulaşılabilir mi?'],
        ['Das ist leider unmöglich.', 'Bu maalesef imkânsız.'],
        ['Beim Autofahren telefoniere ich nie.', 'Araba sürerken asla telefonla konuşmam.'],
        ['Wo ist die Bushaltestelle?', 'Otobüs durağı nerede?']
      ],
      m: [
        ['der Wohnung', 'die Wohnung', '-ung ile biten bütün isimler dişildir.'],
        ['die Mädchen (tekil)', 'das Mädchen', '-chen ile biten isimler, canlı olsa bile das alır.'],
        ['das Haustür', 'die Haustür', 'Birleşik isimde artikeli son kelime (die Tür) belirler.']
      ],
      q: [
        ['frei → ___ Freiheit', ['die', 'der', 'das', 'den'], 0, '-heit → die.'],
        ['Hangi sıfat “ulaşılabilir” demektir?', ['erreichbar', 'erreichlos', 'unerreicht', 'erreichlich'], 0, '-bar = -ebilir.'],
        ['der Bus + die Haltestelle → ___ Bushaltestelle', ['die', 'der', 'das', 'des'], 0, 'Son kelime die Haltestelle.'],
        ['„Ohne Hoffnung“ tek kelimeyle?', ['hoffnungslos', 'hoffnungsvoll', 'unhoffend', 'hoffbar'], 0, '-los = -siz: hoffnungslos.']
      ],
      v: [['die', 'Wohnung', 'die Wohnungen', 'daire'], ['die', 'Bewerbung', 'die Bewerbungen', 'iş başvurusu'], ['die', 'Möglichkeit', 'die Möglichkeiten', 'imkân'], ['die', 'Sicherheit', '—', 'güvenlik'], ['die', 'Gesundheit', '—', 'sağlık'], ['die', 'Nachbarschaft', 'die Nachbarschaften', 'komşuluk, mahalle'], ['das', 'Häuschen', 'die Häuschen', 'küçük ev'], ['', 'kostenlos', '', 'ücretsiz'], ['', 'erreichbar', '', 'ulaşılabilir'], ['', 'sinnvoll', '', 'anlamlı, mantıklı'], ['', 'unmöglich', '', 'imkânsız'], ['der', 'Arbeitsplatz', 'die Arbeitsplätze', 'iş yeri']]
    },
    'b1-24': {
      l: [
        ['was für ein? / welcher?', 'was für ein bir şeyin türünü, özelliğini sorar: Was für ein Auto hast du? – Ein Elektroauto. welcher ise bilinen seçenekler arasından seçtirir: Welches Auto gehört dir? – Das rote da. was für ein’deki ein, cümledeki göreve göre çekimlenir; für’ün Akkusativ etkisi yoktur: Was für ein Mann (Nom.) ist das? Was für einen Mann (Akk.) hat sie geheiratet? Mit was für einem Zug (Dat.) fährst du? Çoğulda ve sayılamayan isimlerde ein düşer: Was für Schuhe? Was für Musik?'],
        ['Ünlem olarak was für', 'Duygu belirtmek için de kullanılır: Was für ein schöner Tag! Was für eine Überraschung! Was für ein Chaos! Türkçedeki “Ne güzel bir gün!” yapısının birebir karşılığıdır.'],
        ['beide ve beides', 'beide “ikisi de” demektir ve çoğul isimle kullanılır: Beide Kinder gehen zur Schule. Artikelle birlikte sıfat gibi çekimlenir: die beiden Kinder, mit meinen beiden Brüdern. Zamir olarak: Wir beide gehen ins Kino. İki ayrı şeyi bir arada söylerken tekil beides: Möchtest du Kaffee oder Tee? – Beides! “İkisinden hiçbiri” için keiner von beiden.'],
        ['hin ve her', 'her konuşana doğru, hin konuşandan uzağa olan hareketi anlatır: Komm her! (buraya gel), Geh hin! (oraya git). Soru kelimelerinde: Woher kommst du? Wohin gehst du? (Konuşmada: Wo kommst du her? Wo gehst du hin?) Ayrılabilen fiillerde: herein / hinein, heraus / hinaus, herunter / hinunter. Günlük konuşmada bunlar kısalır: rein, raus, runter, rauf.'],
        ['der/die/das işaret zamiri ve irgend-', 'Konuşma dilinde er/sie/es yerine vurgulu der/die/das kullanılır ve genellikle cümlenin başına gelir: Kennst du den neuen Kollegen? – Den kenne ich nicht. Die Jacke? Die habe ich gestern gekauft. Das weiß ich nicht. irgend- belirsizlik katar: irgendwo (bir yerde), irgendwann (bir ara), irgendwie (bir şekilde), irgendjemand (birisi), irgendwas (bir şey), irgendein (herhangi bir).']
      ],
      e: [
        ['Was für eine Wohnung sucht ihr? – Eine mit Balkon.', 'Nasıl bir daire arıyorsunuz? – Balkonlu bir daire.'],
        ['Was für ein Glück!', 'Ne şans!'],
        ['Meine beiden Schwestern wohnen in Hamburg.', 'İki kız kardeşim de Hamburg’da oturuyor.'],
        ['Keiner von beiden hat angerufen.', 'İkisinden hiçbiri aramadı.'],
        ['Kommen Sie doch herein!', 'Buyurun, içeri girin!'],
        ['Wo fährst du im Sommer hin?', 'Yazın nereye gidiyorsun?'],
        ['Der Film? Den habe ich schon zweimal gesehen.', 'Film mi? Onu iki kez izledim zaten.'],
        ['Irgendwann besuche ich dich in Berlin.', 'Bir gün seni Berlin’de ziyaret edeceğim.']
      ],
      m: [
        ['Was für ein Bücher liest du?', 'Was für Bücher liest du?', 'Çoğulda ein kullanılmaz.'],
        ['Was für einen Zug fährst du mit?', 'Mit was für einem Zug fährst du?', 'Hali edat (mit) belirler, für değil: mit + Dativ.'],
        ['Komm hin! (Yanıma gel.)', 'Komm her!', 'Konuşana doğru hareket her ile anlatılır.']
      ],
      q: [
        ['___ Wohnung gefällt dir besser, die große oder die kleine?', ['Welche', 'Was für eine', 'Was für', 'Wie'], 0, 'Bilinen iki seçenek arasından seçim: welche.'],
        ['Ich habe zwei Brüder. ___ sind Lehrer.', ['Beide', 'Beides', 'Beiden', 'Beider'], 0, 'Kişiler için çoğul: beide.'],
        ['Kennst du das Café am Markt? – Ja, ___ kenne ich.', ['das', 'den', 'die', 'es ist'], 0, 'das Café → işaret zamiri das.'],
        ['„Bir ara“ anlamında hangisi?', ['irgendwann', 'irgendwo', 'irgendwie', 'irgendwer'], 0, 'irgendwann = bir zaman, bir ara.']
      ],
      v: [['', 'was für ein', '', 'ne tür bir, nasıl bir'], ['', 'beide', '', 'ikisi de'], ['', 'beides', '', 'her ikisi (şey)'], ['', 'herein', '', 'içeri (buraya)'], ['', 'hinaus', '', 'dışarı (oraya)'], ['', 'irgendwo', '', 'bir yerde'], ['', 'irgendwann', '', 'bir ara, bir gün'], ['', 'irgendwie', '', 'bir şekilde'], ['', 'irgendjemand', '', 'birisi'], ['die', 'Überraschung', 'die Überraschungen', 'sürpriz']]
    }
  });

  /* ---- yeni ünitelere “bu ünitenin sonunda / ezber hilesi / biliyor muydun / gerçek hayatta” ---- */
  Object.assign(DXX, {
    'b1-19': { c: ['Haberlerde ve resmî metinlerde aktarılan sözü tanıyabilirsin.', 'Birinin söylediğini sein ve haben ile tarafsızca aktarabilirsin.', 'Soruları ve emirleri dolaylı anlatıma çevirebilirsin.'],
      t: 'Konjunktiv I’in en sık dört biçimi bir cümlede: “Er sagt, er SEI krank, HABE Fieber, KÖNNE nicht kommen und WERDE morgen anrufen.”',
      f: 'Alman gazeteleri bir iddiayı aktarırken Konjunktiv I kullanır; böylece söylenenin doğru olduğunu kendileri iddia etmemiş olurlar. Haber okumak, dolaylı anlatımı öğrenmenin en iyi yoludur.',
      d: [['Kollegin', 'Hat der Chef etwas gesagt?', 'hat deer şef etvas gezaakt', 'Şef bir şey söyledi mi?'], ['Kollege', 'Ja, er hat gesagt, das Meeting sei auf Donnerstag verschoben.', 'yaa, eer hat gezaakt, das miiting zay auf donerstaak ferşoobın', 'Evet, toplantının perşembeye ertelendiğini söyledi.'], ['Kollegin', 'Und warum?', 'unt vaarum', 'Neden peki?'], ['Kollege', 'Er meinte, er habe am Mittwoch einen Termin beim Kunden.', 'eer maynte, eer haabe am mitvoh aynın termiin baym kundın', 'Çarşamba günü müşteride randevusu olduğunu söyledi.']] },
    'b1-20': { c: ['En sık kullanılan edat alan sıfatları doğru edat ve halle kullanabilirsin.', 'darauf, damit, darüber ile cümle bağlayabilirsin.', 'Resmî yazışmada isim-fiil kalıplarıyla daha profesyonel yazabilirsin.'],
      t: 'Sıfatları duygusuna göre gruplayın: sevinç ve üzüntü “über” (froh, traurig, überrascht über), bekleme ve merak “auf” (gespannt, neugierig auf), memnuniyet ve uzlaşma “mit” (zufrieden, einverstanden mit).',
      f: 'Resmî Almancada isim-fiil kalıpları o kadar yaygındır ki bu yazı tarzına “Behördendeutsch” (resmî daire Almancası) denir: “Wir bitten Sie, den Antrag zur Kenntnis zu nehmen …”',
      d: [['Mitarbeiterin', 'Sind Sie mit meinem Vorschlag einverstanden?', 'zint zii mit maynem foorşlaak aynferştandın', 'Önerime katılıyor musunuz?'], ['Chef', 'Im Prinzip ja. Aber wir müssen noch eine Entscheidung treffen.', 'im printsiip yaa. aaba viir müsın noh ayne entşaydung trefın', 'Prensipte evet. Ama henüz bir karar vermemiz gerekiyor.'], ['Mitarbeiterin', 'Gut. Für Rückfragen stehe ich Ihnen zur Verfügung.', 'guut. füür rükfraagın ştee ih iinın tsuur ferfüügung', 'Peki. Sorularınız için hazırım.'], ['Chef', 'Danke, ich gebe Ihnen bis Freitag Bescheid.', 'danke, ih geebe iinın bis fraytaak beşayt', 'Teşekkürler, cumaya kadar size haber veririm.']] },
    'b1-21': { c: ['Görüş yazısını giriş, gelişme ve sonuç olarak düzenleyebilirsin.', 'außerdem, dennoch, folglich, stattdessen ile cümleleri doğru sırayla bağlayabilirsin.', 'deshalb ile sodass arasındaki farkı uygulayabilirsin.'],
      t: 'Bir forum yazısının iskeleti: Zunächst … · Außerdem … · Allerdings … · Daher … · Zusammenfassend … Bu beş kelimeyi kullanmak bile Goethe B1 Schreiben’de “Kohärenz” puanını yükseltir.',
      f: 'sodass ayrı da yazılabilir (so dass); bugün iki yazım da doğrudur ve sınavda ikisi de kabul edilir. Ama so + sıfat … dass yapısında so ve dass her zaman ayrıdır.',
      d: [['A', 'Ziehst du in die neue Wohnung?', 'tsiist duu in di noye voonung', 'Yeni daireye taşınıyor musun?'], ['B', 'Ja. Sie ist zwar klein, dennoch gefällt sie mir.', 'yaa. zii ist tsvaar klayn, denoh gefelt zii miir', 'Evet. Küçük gerçi ama yine de hoşuma gidiyor.'], ['A', 'Und die Lage?', 'unt di laage', 'Ya konumu?'], ['B', 'Super. Außerdem ist die Miete niedrig, sodass ich mehr sparen kann.', 'zuupa. ausserdeem ist di miite niidrih, zoodas ih meer şpaarın kan', 'Harika. Üstelik kira düşük, böylece daha çok biriktirebilirim.']] },
    'b1-22': { c: ['Bir işi başkasına yaptırdığını lassen ile anlatabilirsin.', 'Gördüğün ve duyduğun olayları tek cümlede aktarabilirsin.', 'Ich habe nicht kommen können gibi çift mastarlı cümleleri tanıyıp kurabilirsin.'],
      t: 'Türkçede “-dir/-tir” eki gördüğünde lassen’i düşün: yaptırmak, kestirmek, temizletmek → machen lassen, schneiden lassen, reinigen lassen.',
      f: 'Çift mastar Almancada nadir görülen bir yapıdır; bu yüzden ana dili Almanca olanlar da konuşurken çoğunlukla “Ich konnte nicht kommen” demeyi tercih eder.',
      d: [['Freundin', 'Deine Haare sehen toll aus!', 'dayne haare zeeın tol aus', 'Saçların harika görünüyor!'], ['Du', 'Danke! Ich habe sie gestern schneiden lassen.', 'danke! ih haabe zii gestan şnaydın lasın', 'Teşekkürler! Dün kestirdim.'], ['Freundin', 'Warum warst du nicht auf der Party?', 'vaarum vaarst duu niht auf deer paati', 'Neden partide değildin?'], ['Du', 'Ich habe leider arbeiten müssen.', 'ih haabe layda arbaytın müsın', 'Maalesef çalışmak zorunda kaldım.']] },
    'b1-23': { c: ['Bilmediğin bir kelimenin anlamını ekinden tahmin edebilirsin.', '-ung, -heit, -keit, -schaft, -chen ile biten kelimelerin artikelini kurala göre bilirsin.', 'Uzun birleşik isimleri parçalarına ayırarak okuyabilirsin.'],
      t: '“UNG-HEIT-KEIT-SCHAFT, hepsi die’ye bağlı kaldı.” Bu dört ek tek başına binlerce kelimenin artikelini çözer.',
      f: 'Almancanın en uzun kelimelerinden biri “Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz” idi (sığır eti etiketleme denetimi görev devri yasası). Yasa 2013’te kaldırılınca kelime de resmî kullanımdan çıktı.',
      d: [['A', 'Ist die Anmeldung kostenpflichtig?', 'ist di anmeldung kostınpfliçtih', 'Kayıt ücretli mi?'], ['B', 'Nein, sie ist kostenlos.', 'nayn, zii ist kostınloos', 'Hayır, ücretsiz.'], ['A', 'Und ist das Büro gut erreichbar?', 'unt ist das büroo guut erayhbaar', 'Büroya ulaşmak kolay mı?'], ['B', 'Ja, direkt neben der Bushaltestelle.', 'yaa, direkt neebın deer busalteştele', 'Evet, otobüs durağının hemen yanında.']] },
    'b1-24': { c: ['Bir şeyin türünü was für ein ile sorabilirsin.', 'beide, hin/her ve irgend- ile günlük konuşmayı daha doğal yapabilirsin.', 'Konuşmada der/die/das ile vurgulu cevap verebilirsin.'],
      t: 'her = HERe gibi düşün (İngilizce “here” → buraya). hin ise konuşandan uzağa: Wohin? Hinaus!',
      f: 'irgend- ile kurulan kelimeler bitişik yazılır: irgendwo, irgendwann, irgendetwas. Ayrı yazılan istisna “irgend so ein” gibi kalıplardır: Irgend so ein Typ hat angerufen (Böyle biri aradı).',
      d: [['Verkäufer', 'Was für ein Fahrrad suchen Sie?', 'vas füür ayn faarad zuuhın zii', 'Nasıl bir bisiklet arıyorsunuz?'], ['Kundin', 'Irgendein leichtes für die Stadt.', 'irgındayn layhtıs füür di ştat', 'Şehir için hafif herhangi bir tane.'], ['Verkäufer', 'Das rote oder das blaue? Beide sind im Angebot.', 'das roote ooda das blaue? bayde zint im angeboot', 'Kırmızı mı mavi mi? İkisi de indirimde.'], ['Kundin', 'Das blaue! Das nehme ich.', 'das blaue! das neeme ih', 'Mavi olan! Onu alıyorum.']] }
  });

  /* ================= 2) MEVCUT ÜNİTELERE EK BÖLÜMLER ================= */
  var ADD = {
    'a1-07': {
      l: [['mögen, möchte ve gern', 'Üçü de “sevmek / istemek” gibi çevrilir ama farklı işler yapar. mögen + isim: bir şeyi sevmek, hoşlanmak → Ich mag Kaffee. Ich mag dich. (ich mag, du magst, er mag: kökü değişir!) gern + fiil: bir eylemi severek yapmak → Ich trinke gern Kaffee. Ich spiele gern Fußball. möchte: şu an kibarca istemek → Ich möchte einen Kaffee, bitte. Daha çok sevmek: lieber, en çok: am liebsten → Ich trinke lieber Tee. Am liebsten trinke ich Wasser.']],
      e: [['Ich mag Schokolade.', 'Çikolata severim.'], ['Ich koche gern.', 'Yemek yapmayı severim.'], ['Möchtest du etwas trinken?', 'Bir şey içmek ister misin?'], ['Am liebsten reise ich im Sommer.', 'En çok yazın seyahat etmeyi severim.']],
      m: [['Ich mag Fußball spielen.', 'Ich spiele gern Fußball.', 'Bir eylemi sevdiğini söylerken gern + fiil en doğal yoldur.'], ['Ich möchte Kaffee. (genel olarak severim)', 'Ich mag Kaffee.', 'möchte şu anki istek içindir; genel zevk için mögen.']],
      q: [['Ich ___ Pizza. (Pizzayı severim.)', ['mag', 'möchte', 'gern', 'magst'], 0, 'İsimle genel zevk: ich mag.'], ['Er schwimmt ___ .', ['gern', 'mag', 'möchte', 'lieber gern'], 0, 'Eylemi severek yapmak: fiil + gern.'], ['Kafede kibar sipariş: Ich ___ einen Tee, bitte.', ['möchte', 'mag', 'gern', 'mögen'], 0, 'Kibar istek: möchte.']]
    },
    'a1-09': {
      l: [['nicht cümlenin neresinde durur?', '1) Bütün cümleyi olumsuz yaparken nicht genellikle sonda ya da sona yakın durur: Ich komme heute nicht. Ich kenne den Mann nicht. 2) Sıfat, zarf ve edatlı öbeklerin ÖNÜNE gelir: Das ist nicht teuer. Ich wohne nicht in Berlin. 3) Mastar, Partizip II ve ayrılan önekin önüne gelir: Ich kann nicht kommen. Ich habe nicht geschlafen. Ich rufe dich nicht an. 4) Sadece tek bir öğeyi olumsuz yaparsanız nicht o öğenin önüne gelir ve genellikle sondern ile devam eder: Ich komme nicht heute, sondern morgen.']],
      e: [['Das Essen ist nicht scharf.', 'Yemek acı değil.'], ['Ich fahre nicht mit dem Bus.', 'Otobüsle gitmiyorum.'], ['Wir sehen heute nicht fern.', 'Bugün televizyon izlemiyoruz.'], ['Nicht Anna, sondern Lisa hat angerufen.', 'Anna değil, Lisa aradı.']],
      m: [['Ich nicht komme.', 'Ich komme nicht.', 'Fiil 2. sırada kalır; nicht arkadan gelir.'], ['Ich rufe nicht dich an.', 'Ich rufe dich nicht an.', 'Nesne zamiri (dich) nicht’in önünde; nicht ayrılan önekten (an) hemen önce.']],
      q: [['Doğru sıra hangisi?', ['Ich kann heute nicht kommen.', 'Ich kann nicht heute kommen.', 'Ich nicht kann heute kommen.'], 0, 'Cümlenin tamamı olumsuz: nicht mastarın (kommen) hemen önünde.'], ['Das Zimmer ist ___ .', ['nicht groß', 'groß nicht', 'kein groß'], 0, 'Sıfat nicht ile olumsuz olur ve nicht sıfatın önüne gelir.'], ['Ich fahre ___ nach Paris, sondern nach Rom.', ['nicht', 'kein', 'keine', 'nichts'], 0, 'Tek öğeyi olumsuz yapıp sondern ile düzeltme.']]
    },
    'a1-11': {
      l: [['es gibt: “var” demenin yolu', 'Bir yerde bir şeyin bulunduğunu söylerken es gibt kullanılır ve arkasından gelen isim Akkusativ’dedir: Es gibt einen Park (der Park → einen). Es gibt eine Bäckerei. Es gibt ein Kino. es gibt tekil kalır, isim çoğul olsa bile: Es gibt viele Restaurants. Soru: Gibt es hier einen Supermarkt? Olumsuz: Es gibt keinen Bahnhof. haben ise sahiplik bildirir: Ich habe ein Auto (benim arabam var).']],
      e: [['Gibt es hier in der Nähe eine Apotheke?', 'Yakınlarda eczane var mı?'], ['In meiner Straße gibt es einen Supermarkt.', 'Sokağımda bir süpermarket var.'], ['Heute gibt es Fisch.', 'Bugün (yemekte) balık var.'], ['Hier gibt es keinen Parkplatz.', 'Burada park yeri yok.']],
      m: [['Es gibt ein Park.', 'Es gibt einen Park.', 'es gibt Akkusativ ister: der Park → einen Park.'], ['Es geben viele Cafés.', 'Es gibt viele Cafés.', 'es gibt hep tekildir.']],
      q: [['In der Stadt gibt es ___ Bahnhof.', ['einen', 'ein', 'eine', 'der'], 0, 'der Bahnhof → Akkusativ: einen.'], ['___ es hier ein Café?', ['Gibt', 'Gebt', 'Hat', 'Ist'], 0, 'Soru: Gibt es …?'], ['Hier gibt es ___ Supermarkt. (yok)', ['keinen', 'kein', 'nicht', 'keine'], 0, 'Eril Akkusativ olumsuz: keinen.']]
    },
    'b1-04': {
      l: [['Resmî dilin Genitiv edatları', 'wegen ve trotz’un yanında resmî yazılarda, haberlerde ve iş e-postalarında Genitiv alan başka edatlar da çok sık geçer: aufgrund (… nedeniyle): aufgrund des Wetters; innerhalb / außerhalb (… içinde / dışında): innerhalb einer Woche, außerhalb der Stadt; während (… sırasında): während des Urlaubs; statt / anstatt (… yerine): statt eines Briefes; mithilfe (… yardımıyla): mithilfe eines Wörterbuchs; infolge (… sonucunda); bezüglich (… ile ilgili): bezüglich Ihrer Anfrage; anlässlich (… vesilesiyle). laut (… göre) çoğunlukla artikelsiz kullanılır: laut Vertrag, laut Fahrplan.'], ['Konuşmada Dativ, yazıda Genitiv', 'Günlük konuşmada wegen ve trotz’tan sonra sık sık Dativ duyarsınız: wegen dem Regen. Yazıda ve sınavda Genitiv kullanın: wegen des Regens. Artikel yoksa ve Genitiv belli olmuyorsa von + Dativ kullanılır: innerhalb von zwei Wochen.']],
      e: [['Aufgrund eines Unfalls ist die Autobahn gesperrt.', 'Bir kaza nedeniyle otoyol kapalı.'], ['Bitte bezahlen Sie die Rechnung innerhalb von 14 Tagen.', 'Lütfen faturayı 14 gün içinde ödeyin.'], ['Laut Wetterbericht wird es morgen regnen.', 'Hava raporuna göre yarın yağmur yağacak.'], ['Bezüglich Ihrer Anfrage melde ich mich morgen.', 'Talebinizle ilgili yarın size dönüş yapacağım.']],
      m: [['aufgrund dem Streik', 'aufgrund des Streiks', 'aufgrund Genitiv ister: der Streik → des Streiks.']],
      q: [['___ des schlechten Wetters wurde das Konzert abgesagt.', ['Aufgrund', 'Mit', 'Seit', 'Trotz'], 0, 'Sebep bildiren resmî Genitiv edatı: aufgrund.'], ['Wir wohnen ___ der Stadt, auf dem Land.', ['außerhalb', 'innerhalb', 'während', 'statt'], 0, 'Şehrin dışında: außerhalb.'], ['___ Fahrplan kommt der Zug um 8 Uhr.', ['Laut', 'Wegen', 'Trotz', 'Bei'], 0, 'laut = -e göre.']],
      v: [['', 'aufgrund (+ Gen.)', '', '… nedeniyle'], ['', 'innerhalb (+ Gen.)', '', '… içinde'], ['', 'außerhalb (+ Gen.)', '', '… dışında'], ['', 'mithilfe (+ Gen.)', '', '… yardımıyla'], ['', 'bezüglich (+ Gen.)', '', '… ile ilgili']]
    },
    'b1-08': {
      l: [['Passiv’in alternatifleri', 'Edilgen anlamı her zaman werden ile kurmak gerekmez. 1) man + etken cümle: Man repariert die Straße (= Die Straße wird repariert). 2) sich lassen + mastar = “-ebilir”: Das Problem lässt sich lösen (= kann gelöst werden). Das Fenster lässt sich nicht öffnen. 3) sein + zu + mastar = “-ebilir” ya da “-meli”: Die Aufgabe ist leicht zu lösen (çözülebilir). Der Antrag ist bis Freitag abzugeben (teslim edilmeli). 4) -bar sıfatı: Das Problem ist lösbar. Bu yapılar özellikle resmî metinlerde ve kullanım talimatlarında çok sık görülür.']],
      e: [['Das lässt sich leicht erklären.', 'Bu kolayca açıklanabilir.'], ['Die Formulare sind vollständig auszufüllen.', 'Formlar eksiksiz doldurulmalıdır.'], ['Hier spricht man Deutsch.', 'Burada Almanca konuşulur.'], ['Der Fehler ist nicht zu übersehen.', 'Hatayı gözden kaçırmak mümkün değil.']],
      m: [['Das Problem lässt sich zu lösen.', 'Das Problem lässt sich lösen.', 'sich lassen’den sonra zu gelmez; sein + zu yapısıyla karıştırılmamalı.']],
      q: [['Die Tür ___ sich nicht schließen. (kapanmıyor)', ['lässt', 'ist', 'wird', 'hat'], 0, 'sich lassen + mastar = -ebilir / -emez.'], ['Die Rechnung ist sofort ___ .', ['zu bezahlen', 'bezahlen', 'bezahlt zu', 'zu bezahlt'], 0, 'sein + zu + mastar = ödenmelidir.'], ['„Der Text kann gelesen werden.“ = Der Text ist …', ['lesbar', 'leslos', 'gelesen bar', 'unlesen'], 0, '-bar = -ebilir.']]
    },
    'b1-13': {
      l: [['Modal fiillerle tahmin', 'Modal fiiller sadece yetenek ve zorunluluk değil, ne kadar emin olduğumuzu da anlatır. Kesinlikten olasılığa doğru: Er muss krank sein (eminim, %90). Er wird wohl krank sein (muhtemelen). Er dürfte krank sein (büyük ihtimalle, %75). Er könnte / kann krank sein (olabilir, %50). Er kann nicht krank sein (imkânsız). Dikkat: “muss nicht” imkânsızlık değil, “gerekmiyor” demektir.'], ['Futur II ve geçmişe dair tahmin', 'Geçmişte olmuş bir şeyi tahmin ederken modal fiil + Partizip II + haben/sein kullanılır: Er muss den Zug verpasst haben (treni kaçırmış olmalı). Sie könnte schon nach Hause gegangen sein (eve gitmiş olabilir). Futur II de aynı işi yapar: Er wird den Zug verpasst haben (treni kaçırmış olsa gerek). Futur II ayrıca gelecekte tamamlanmış bir işi anlatır: Bis Montag werde ich den Bericht geschrieben haben.']],
      e: [['Das Licht ist an. Sie muss zu Hause sein.', 'Işık açık. Evde olmalı.'], ['Das dürfte kein Problem sein.', 'Bu büyük ihtimalle sorun olmaz.'], ['Er könnte im Stau stehen.', 'Trafikte kalmış olabilir.'], ['Sie wird den Termin vergessen haben.', 'Randevuyu unutmuş olsa gerek.']],
      m: [['Er muss nicht krank sein. (= imkânsız)', 'Er kann nicht krank sein.', 'İmkânsızlık için kann nicht; muss nicht “şart değil” demektir.']],
      q: [['Neredeyse eminim: Der Schlüssel ___ im Auto sein.', ['muss', 'könnte', 'darf', 'soll'], 0, 'Güçlü tahmin: muss.'], ['Er antwortet nicht. Er ___ schon schlafen. (büyük ihtimalle)', ['dürfte', 'darf', 'durfte', 'dürfen'], 0, 'Konjunktiv II dürfte = büyük ihtimalle.'], ['Geçmişe tahmin: Sie ___ den Bus verpasst haben.', ['muss', 'hat', 'ist', 'wurde'], 0, 'muss + Partizip II + haben.']]
    }
  };
  Object.keys(ADD).forEach(function (k) {
    var t = DXU[k] = DXU[k] || {}, a = ADD[k];
    Object.keys(a).forEach(function (f) { t[f] = (t[f] || []).concat(a[f]); });
  });
})();
