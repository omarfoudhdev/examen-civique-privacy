// Builds one privacy page per app from examen-civique/index.html (reference texts, 10 languages)
// plus Dutch. Only the app-specific sentences change: app name, exam, data protection authority.
// Usage: node tools/build.mjs
import fs from "fs";
const SRC = "examen-civique/index.html";
const html = fs.readFileSync(SRC, "utf8");
const js = html.slice(html.indexOf("const UPDATED"), html.indexOf("const ORDER"));
const T = new Function(js + "; return T;")();

// Generic sentences (no French procedure list). {EXAM} and {DPA} are filled per app.
const L = {
  fr: { P: "Vos réponses, vos scores et vos réglages sont enregistrés uniquement sur votre appareil. Ils ne sont pas envoyés sur nos serveurs. Ils sont effacés si vous désinstallez l'application ou utilisez « Réinitialiser » dans les Réglages.",
        C: "L'application s'adresse aux adultes qui préparent l'examen {EXAM}. Elle n'est pas destinée aux enfants de moins de 13 ans.",
        D: "Vous pouvez aussi saisir l'autorité de protection des données de votre pays, par exemple {DPA}." },
  en: { P: "Your answers, scores and settings are stored only on your device. They are not sent to our servers. They are deleted when you uninstall the app or use “Reset” in Settings.",
        C: "The app is meant for adults preparing the {EXAM} exam. It is not directed at children under 13.",
        D: "You may also contact the data protection authority of your country, for example {DPA}." },
  ar: { P: "تُحفَظ إجاباتك ونتائجك وإعداداتك على جهازك فقط، ولا تُرسَل إلى خوادمنا. وتُحذف عند إلغاء تثبيت التطبيق أو عند استخدام «إعادة الضبط» في الإعدادات.",
        C: "التطبيق موجّه إلى البالغين الذين يستعدون لامتحان {EXAM}، وليس موجّهًا للأطفال دون 13 عامًا.",
        D: "ويمكنك أيضًا مراسلة هيئة حماية البيانات في بلدك، مثل {DPA}." },
  es: { P: "Sus respuestas, puntuaciones y ajustes se guardan solo en su dispositivo. No se envían a nuestros servidores. Se borran al desinstalar la aplicación o al usar «Restablecer» en Ajustes.",
        C: "La aplicación está dirigida a adultos que preparan el examen {EXAM}. No está destinada a menores de 13 años.",
        D: "También puede dirigirse a la autoridad de protección de datos de su país, por ejemplo {DPA}." },
  pt: { P: "As suas respostas, pontuações e definições ficam guardadas apenas no seu dispositivo. Não são enviadas para os nossos servidores. São apagadas ao desinstalar a aplicação ou ao usar «Repor» nas Definições.",
        C: "A aplicação destina-se a adultos que preparam o exame {EXAM}. Não se destina a crianças com menos de 13 anos.",
        D: "Pode também contactar a autoridade de proteção de dados do seu país, por exemplo {DPA}." },
  de: { P: "Ihre Antworten, Ergebnisse und Einstellungen werden nur auf Ihrem Gerät gespeichert. Sie werden nicht an unsere Server gesendet. Sie werden gelöscht, wenn Sie die App deinstallieren oder in den Einstellungen „Zurücksetzen“ wählen.",
        C: "Die App richtet sich an Erwachsene, die sich auf die Prüfung {EXAM} vorbereiten. Sie ist nicht für Kinder unter 13 Jahren bestimmt.",
        D: "Sie können sich auch an die Datenschutzbehörde Ihres Landes wenden, zum Beispiel {DPA}." },
  it: { P: "Le risposte, i punteggi e le impostazioni sono salvati solo sul tuo dispositivo. Non vengono inviati ai nostri server. Vengono cancellati se disinstalli l'app o usi «Reimposta» nelle Impostazioni.",
        C: "L'app è destinata agli adulti che preparano l'esame {EXAM}. Non è rivolta ai minori di 13 anni.",
        D: "Puoi anche rivolgerti all'autorità per la protezione dei dati del tuo paese, ad esempio {DPA}." },
  tr: { P: "Cevaplarınız, puanlarınız ve ayarlarınız yalnızca cihazınızda saklanır. Sunucularımıza gönderilmez. Uygulamayı kaldırdığınızda veya Ayarlar'da “Sıfırla”yı kullandığınızda silinir.",
        C: "Uygulama, {EXAM} sınavına hazırlanan yetişkinler içindir. 13 yaşın altındaki çocuklara yönelik değildir.",
        D: "Ülkenizdeki veri koruma kurumuna da başvurabilirsiniz, örneğin {DPA}." },
  ru: { P: "Ваши ответы, результаты и настройки хранятся только на вашем устройстве. Они не отправляются на наши серверы и удаляются при удалении приложения или при использовании «Сброса» в настройках.",
        C: "Приложение предназначено для взрослых, готовящихся к экзамену {EXAM}. Оно не предназначено для детей младше 13 лет.",
        D: "Вы также можете обратиться в орган по защите данных вашей страны, например {DPA}." },
  zh: { P: "您的答案、成绩和设置仅保存在您的设备上，不会发送到我们的服务器。卸载应用或在设置中使用「重置」后即被删除。",
        C: "本应用面向准备 {EXAM} 考试的成年人，不面向 13 岁以下儿童。",
        D: "您也可以联系您所在国家的数据保护机构，例如 {DPA}。" },
};

// Dutch: full translation of the reference text (French), same facts.
T.nl = { name: "Nederlands", title: "Privacybeleid", updated: "Bijgewerkt op", intro: "Deze pagina legt uit welke gegevens de Android-app “Examen civique” (uitgever: FDDev) gebruikt, waarom, en welke keuzes u heeft. De app is onafhankelijk: hij is niet verbonden aan een overheidsinstantie en geeft geen certificaat af.",
  s: [
   ["Geen account, geen persoonsgegevens gevraagd", ["U hoeft geen account aan te maken. De app vraagt niet om uw naam, e-mailadres, telefoonnummer of identiteitsbewijs."]],
   ["Uw voortgang blijft op uw telefoon", [""]],
   ["Downloaden van de vragen", ["Bij de eerste start, en daarna ongeveer één keer per week, downloadt de app de vragen van onze server (gehost door Supabase, in de Europese Unie). Zoals bij elke internetverbinding wordt uw IP-adres verwerkt. Wij bewaren daarvan alleen een versleutelde (gehashte) vingerafdruk, hoogstens twee uur, uitsluitend om misbruik te beperken. Er worden geen andere gegevens verstuurd. Onze hostingprovider kan het IP-adres enkele dagen bewaren in technische beveiligingslogs."]],
   ["Advertenties (Google AdMob)", ["De app is gratis dankzij advertenties van Google AdMob. Google kan de advertentie-ID van uw apparaat, uw IP-adres en technische informatie gebruiken om advertenties te tonen, hun effect te meten en fraude te bestrijden.", "In de Europese Economische Ruimte, het Verenigd Koninkrijk en Zwitserland vragen wij bij de eerste start om uw toestemming (formulier van Google). U kunt deze keuze altijd wijzigen via Instellingen > Privacykeuzes voor advertenties. Zonder toestemming zijn de advertenties niet gepersonaliseerd.", "Beleid van Google: <a href=\"https://policies.google.com/privacy\">policies.google.com/privacy</a>"]],
   ["Statistieken en crashrapporten (Firebase)", ["Wij gebruiken Firebase Analytics (gebruiksstatistieken, bijvoorbeeld geopende schermen, gekoppeld aan een willekeurige ID van de installatie) en Firebase Crashlytics (technische rapporten bij een crash) om de app te verbeteren. Deze gegevens bevatten niet uw naam of uw antwoorden."]],
   ["Wat wij niet doen", ["Wij verkopen geen gegevens.", "Wij hebben geen toegang tot uw contacten, foto's, bestanden of locatie.", "Voorlezen gebruikt de spraaksynthese van uw telefoon, op het apparaat zelf."]],
   ["Kinderen", [""]],
   ["Uw rechten", ["Op grond van de AVG kunt u inzage, correctie of verwijdering van uw gegevens vragen en bezwaar maken tegen de verwerking. Omdat wij geen persoonsgegevens bewaren die aan uw identiteit zijn gekoppeld, staan de meeste gegevens op uw apparaat, waar u ze kunt wissen. Voor gegevens die Google verwerkt, gebruikt u de instellingen van uw Google-account of apparaat (Instellingen > Google > Advertenties). Zie ook hieronder."]],
   ["Contact", ["Voor vragen kunt u mailen naar het e-mailadres van de ontwikkelaar op de Google Play-pagina van de app."]],
   ["Wijzigingen", ["Wij kunnen deze pagina bijwerken. De datum van de laatste wijziging staat bovenaan."]],
  ]};
L.nl = { P: "Uw antwoorden, scores en instellingen worden alleen op uw apparaat opgeslagen. Ze worden niet naar onze servers gestuurd. Ze worden gewist als u de app verwijdert of “Resetten” gebruikt in Instellingen.",
         C: "De app is bedoeld voor volwassenen die zich voorbereiden op het examen {EXAM}. Hij is niet bedoeld voor kinderen jonger dan 13 jaar.",
         D: "U kunt ook contact opnemen met de gegevensbeschermingsautoriteit van uw land, bijvoorbeeld {DPA}." };

const link = (name, url) => `${name} (<a href="https://${url}">${url}</a>)`;
const APPS = {
  knm: { app: "Inburgeringsexamen KNM", exam: "KNM (inburgering)", dpa: link("Autoriteit Persoonsgegevens", "autoriteitpersoonsgegevens.nl"),
         order: ["nl", "en", "ar", "tr", "fr", "es", "pt", "de", "it", "ru", "zh"], brand: ["#B33A0B", "#FF9F6B"] },
  ccse: { app: "Examen CCSE Nacionalidad", exam: "CCSE", dpa: link("AEPD", "www.aepd.es"),
          order: ["es", "en", "ar", "fr", "pt", "it", "de", "tr", "ru", "zh", "nl"], brand: ["#A3141B", "#FF8E8F"] },
  einbuergerungstest: { app: "Einbürgerungstest", exam: "Einbürgerungstest", dpa: link("BfDI", "www.bfdi.bund.de"),
          order: ["de", "en", "tr", "ar", "ru", "fr", "es", "pt", "it", "zh", "nl"], brand: ["#2E2A25", "#E3C27A"] },
  "us-citizenship-test": { app: "US Citizenship Test", exam: "US citizenship (naturalization civics test)", dpa: link("FTC", "www.ftc.gov"),
          order: ["en", "es", "zh", "ar", "fr", "pt", "ru", "de", "it", "tr", "nl"], brand: ["#1B3A6B", "#A9C3F0"] },
};

for (const [dir, a] of Object.entries(APPS)) {
  const out = {};
  for (const k of a.order) {
    const t = structuredClone(T[k]); const l = L[k];
    const fill = (s) => s.replaceAll("{EXAM}", a.exam).replaceAll("{DPA}", a.dpa);
    t.intro = t.intro.replace("Examen civique", a.app);
    t.s[1][1] = [l.P];
    t.s[6][1] = [fill(l.C)];
    const r = t.s[7][1][0];
    const cut = k === "nl" ? r.indexOf(" Zie ook hieronder.") : Math.max(r.lastIndexOf(". ", r.indexOf("cnil")), r.lastIndexOf("。", r.indexOf("cnil")), r.lastIndexOf(").", r.indexOf("cnil") ));
    t.s[7][1] = [(cut > 0 ? r.slice(0, cut + (k === "nl" ? 0 : (r[cut] === "。" ? 1 : r[cut] === ")" ? 2 : 1))) : r) + (k === "zh" ? "" : " ") + fill(l.D)];
    out[k] = t;
  }
  let page = html
    .replace(/const T = \{[\s\S]*?\n\};\n/, "const T = " + JSON.stringify(out, null, 1) + ";\n")
    .replace(/const ORDER = \[.*\];/, "const ORDER = " + JSON.stringify(a.order) + ";")
    .replaceAll("Examen civique", a.app)
    .replace('|| "fr"]', `|| "${a.order[0]}"]`).replace('return "fr";', `return "${a.order[0]}";`)
    .replace(/<html lang="fr">/, `<html lang="${a.order[0]}">`)
    .replace(/--brand: #1D3E8F;/, `--brand: ${a.brand[0]};`).replace(/--brand: #8FB0FF;/, `--brand: ${a.brand[1]};`)
    .replace(/<title>[^<]*<\/title>/, `<title>${a.app} – Privacy policy</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="Privacy policy of the Android app ${a.app}.">`)
    .replace(/Activez JavaScript[^<]*/, "Enable JavaScript to read the privacy policy.");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/index.html`, page);
  console.log(dir, a.order.length, "languages");
}
