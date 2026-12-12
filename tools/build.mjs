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

// More full translations (same facts as the French reference). s[1] and s[6] are filled from L.
// s[7] ("Your rights") is written without the CNIL sentence: L.D is appended as is (see NO_CUT).
const GP = "<a href=\"https://policies.google.com/privacy\">policies.google.com/privacy</a>";
T.sv = { name: "Svenska", title: "Integritetspolicy", updated: "Uppdaterad", intro: "Den här sidan förklarar vilka uppgifter Android-appen ”Examen civique” (utgivare: FDDev) använder, varför, och vilka val du har. Appen är fristående: den är inte knuten till någon myndighet och utfärdar inga intyg.",
  s: [
   ["Inget konto, inga personuppgifter efterfrågas", ["Du behöver inte skapa något konto. Appen frågar aldrig efter ditt namn, din e-postadress, ditt telefonnummer eller någon id-handling."]],
   ["Dina framsteg stannar på din telefon", [""]],
   ["Nedladdning av frågorna", ["Vid första starten, och sedan ungefär en gång i veckan, laddar appen ner frågorna från vår server (som drivs av Supabase inom Europeiska unionen). Som vid all internetanslutning behandlas din IP-adress. Vi sparar endast ett krypterat (hashat) fingeravtryck av den i högst två timmar, enbart för att förhindra missbruk. Inga andra uppgifter skickas. Vår leverantör av serverdrift kan spara IP-adressen i några dagar i sina tekniska säkerhetsloggar."]],
   ["Annonser (Google AdMob)", ["Appen är gratis tack vare annonser från Google AdMob. Google kan använda enhetens annons-id, din IP-adress och teknisk information för att visa annonser, mäta deras effekt och motverka bedrägerier.", "Inom Europeiska ekonomiska samarbetsområdet, i Storbritannien och i Schweiz ber vi om ditt samtycke vid första starten (Googles formulär). Du kan när som helst ändra ditt val under Inställningar > Integritetsval för annonser. Utan samtycke är annonserna inte personanpassade.", "Googles policy: " + GP]],
   ["Statistik och kraschrapporter (Firebase)", ["Vi använder Firebase Analytics (användningsstatistik, till exempel vilka skärmar som öppnas, kopplad till ett slumpmässigt installations-id) och Firebase Crashlytics (tekniska rapporter när appen kraschar) för att förbättra appen. Uppgifterna innehåller varken ditt namn eller dina svar."]],
   ["Det här gör vi inte", ["Vi säljer inga uppgifter.", "Vi har ingen åtkomst till dina kontakter, foton, filer eller din plats.", "Uppläsningen använder telefonens egen talsyntes, direkt på enheten."]],
   ["Barn", [""]],
   ["Dina rättigheter", ["Enligt dataskyddsförordningen (GDPR) kan du begära tillgång till, rättelse eller radering av uppgifter om dig och invända mot behandlingen. Eftersom vi inte sparar några personuppgifter som är kopplade till din identitet finns de flesta uppgifterna på din enhet, där du kan radera dem. För uppgifter som Google behandlar använder du inställningarna i ditt Google-konto eller på enheten (Inställningar > Google > Annonser)."]],
   ["Kontakt", ["Vid frågor kan du skriva till utvecklarens e-postadress som anges på appens sida på Google Play."]],
   ["Ändringar", ["Vi kan uppdatera den här sidan. Datum för senaste ändring står högst upp."]],
  ]};
L.sv = { P: "Dina svar, resultat och inställningar sparas bara på din enhet. De skickas inte till våra servrar. De raderas om du avinstallerar appen eller använder ”Radera mina framsteg” i Inställningar.",
         C: "Appen riktar sig till vuxna som förbereder sig för {EXAM}. Den är inte avsedd för barn under 13 år.",
         D: "Du kan också vända dig till dataskyddsmyndigheten i ditt land, till exempel {DPA}." };

T.fi = { name: "Suomi", title: "Tietosuojaseloste", updated: "Päivitetty", intro: "Tällä sivulla kerrotaan, mitä tietoja Android-sovellus ”Examen civique” (julkaisija: FDDev) käyttää, mihin tarkoitukseen ja mitä valintoja sinulla on. Sovellus on itsenäinen: se ei liity mihinkään viranomaiseen eikä myönnä todistuksia.",
  s: [
   ["Ei tiliä, ei henkilötietoja", ["Sinun ei tarvitse luoda tiliä. Sovellus ei koskaan kysy nimeäsi, sähköpostiosoitettasi, puhelinnumeroasi eikä henkilöllisyystodistustasi."]],
   ["Edistymisesi pysyy puhelimessasi", [""]],
   ["Kysymysten lataaminen", ["Ensimmäisellä käynnistyskerralla ja sen jälkeen noin kerran viikossa sovellus lataa kysymykset palvelimeltamme (palvelinta ylläpitää Supabase Euroopan unionissa). Kuten kaikissa internetyhteyksissä, IP-osoitettasi käsitellään. Säilytämme siitä vain salatun (tiivistetyn) sormenjäljen enintään kaksi tuntia ja ainoastaan väärinkäytösten estämiseksi. Muita tietoja ei lähetetä. Palveluntarjoajamme voi säilyttää IP-osoitteen muutaman päivän teknisissä tietoturvalokeissaan."]],
   ["Mainokset (Google AdMob)", ["Sovellus on maksuton Google AdMobin näyttämien mainosten ansiosta. Google voi käyttää laitteesi mainostunnusta, IP-osoitettasi ja teknisiä tietoja mainosten näyttämiseen, niiden tehon mittaamiseen ja petosten torjuntaan.", "Euroopan talousalueella, Yhdistyneessä kuningaskunnassa ja Sveitsissä pyydämme suostumustasi ensimmäisellä käynnistyskerralla (Googlen lomake). Voit muuttaa valintaasi milloin tahansa kohdassa Asetukset > Mainosten tietosuojavalinnat. Ilman suostumusta mainokset eivät ole personoituja.", "Googlen tietosuojakäytäntö: " + GP]],
   ["Tilastot ja kaatumisraportit (Firebase)", ["Käytämme sovelluksen parantamiseen Firebase Analyticsia (käyttötilastot, esimerkiksi avatut näkymät, jotka liitetään asennuksen satunnaiseen tunnisteeseen) ja Firebase Crashlyticsia (tekniset raportit sovelluksen kaatuessa). Nämä tiedot eivät sisällä nimeäsi eivätkä vastauksiasi."]],
   ["Mitä emme tee", ["Emme myy mitään tietoja.", "Meillä ei ole pääsyä yhteystietoihisi, valokuviisi, tiedostoihisi tai sijaintiisi.", "Ääneen lukeminen käyttää puhelimesi omaa puhesynteesiä suoraan laitteella."]],
   ["Lapset", [""]],
   ["Oikeutesi", ["Yleisen tietosuoja-asetuksen (GDPR) nojalla voit pyytää pääsyä sinua koskeviin tietoihin, niiden oikaisemista tai poistamista sekä vastustaa niiden käsittelyä. Koska emme säilytä henkilöllisyyteesi liitettyjä henkilötietoja, useimmat tiedot ovat laitteellasi, jossa voit poistaa ne. Googlen käsittelemien tietojen osalta käytä Google-tilisi tai laitteesi asetuksia (Asetukset > Google > Mainokset)."]],
   ["Yhteystiedot", ["Jos sinulla on kysyttävää, kirjoita kehittäjän sähköpostiosoitteeseen, joka on ilmoitettu sovelluksen Google Play -sivulla."]],
   ["Muutokset", ["Voimme päivittää tätä sivua. Päivityspäivä näkyy sivun yläosassa."]],
  ]};
L.fi = { P: "Vastauksesi, tuloksesi ja asetuksesi tallennetaan vain laitteellesi. Niitä ei lähetetä palvelimillemme. Ne poistetaan, jos poistat sovelluksen tai käytät Asetuksissa toimintoa ”Poista edistymiseni”.",
         C: "Sovellus on tarkoitettu aikuisille, jotka valmistautuvat {EXAM}. Sitä ei ole tarkoitettu alle 13-vuotiaille lapsille.",
         D: "Voit myös ottaa yhteyttä maasi tietosuojaviranomaiseen, esimerkiksi: {DPA}." };

T.fa = { name: "فارسی", dir: "rtl", title: "سیاست حفظ حریم خصوصی", updated: "تاریخ به‌روزرسانی", intro: "این صفحه توضیح می‌دهد که برنامهٔ اندرویدی «Examen civique» (ناشر: FDDev) از چه داده‌هایی استفاده می‌کند، به چه دلیل، و چه انتخاب‌هایی دارید. این برنامه مستقل است: به هیچ نهاد دولتی وابسته نیست و هیچ گواهی‌ای صادر نمی‌کند.",
  s: [
   ["بدون حساب کاربری، بدون درخواست اطلاعات شخصی", ["لازم نیست حساب کاربری بسازید. برنامه هرگز نام، نشانی ایمیل، شماره تلفن یا مدرک شناسایی شما را درخواست نمی‌کند."]],
   ["پیشرفت شما روی گوشی‌تان می‌ماند", [""]],
   ["دانلود پرسش‌ها", ["در نخستین اجرا و پس از آن تقریباً هفته‌ای یک بار، برنامه پرسش‌ها را از سرور ما (میزبانی‌شده توسط Supabase در اتحادیهٔ اروپا) دانلود می‌کند. مانند هر اتصال اینترنتی، نشانی IP شما پردازش می‌شود. ما فقط اثر انگشت رمزنگاری‌شدهٔ (هش‌شدهٔ) آن را حداکثر دو ساعت و تنها برای جلوگیری از سوءاستفاده نگه می‌داریم. هیچ دادهٔ دیگری ارسال نمی‌شود. شرکت میزبانی ما ممکن است نشانی IP را چند روز در گزارش‌های فنی امنیتی خود نگه دارد."]],
   ["تبلیغات (Google AdMob)", ["این برنامه به لطف تبلیغاتی که Google AdMob نمایش می‌دهد رایگان است. Google ممکن است از شناسهٔ تبلیغاتی دستگاه، نشانی IP و اطلاعات فنی شما برای نمایش تبلیغات، سنجش اثر آن‌ها و مقابله با تقلب استفاده کند.", "در منطقهٔ اقتصادی اروپا، بریتانیا و سوئیس، در نخستین اجرا رضایت شما را درخواست می‌کنیم (فرم Google). هر زمان بخواهید می‌توانید انتخاب خود را در تنظیمات > گزینه‌های حریم خصوصی تبلیغات تغییر دهید. بدون رضایت شما، تبلیغات شخصی‌سازی نمی‌شوند.", "سیاست Google: " + GP]],
   ["آمار و گزارش‌های خرابی (Firebase)", ["برای بهبود برنامه از Firebase Analytics (آمار استفاده، مثلاً صفحه‌های بازشده، مرتبط با یک شناسهٔ تصادفی نصب) و Firebase Crashlytics (گزارش‌های فنی هنگام از کار افتادن برنامه) استفاده می‌کنیم. این داده‌ها نه نام شما را در بر دارند و نه پاسخ‌هایتان را."]],
   ["کارهایی که انجام نمی‌دهیم", ["ما هیچ داده‌ای نمی‌فروشیم.", "ما به مخاطبان، عکس‌ها، فایل‌ها یا موقعیت مکانی شما دسترسی نداریم.", "خواندن با صدای بلند از موتور تبدیل متن به گفتارِ خود گوشی شما و روی همان دستگاه استفاده می‌کند."]],
   ["کودکان", [""]],
   ["حقوق شما", ["بر اساس مقررات عمومی حفاظت از داده‌ها (GDPR) می‌توانید درخواست دسترسی، اصلاح یا حذف داده‌های مربوط به خود را بدهید و با پردازش آن‌ها مخالفت کنید. از آنجا که ما هیچ دادهٔ شخصیِ مرتبط با هویت شما نگه نمی‌داریم، بیشتر داده‌ها روی دستگاه شما هستند و می‌توانید آن‌ها را همان‌جا پاک کنید. برای داده‌هایی که Google پردازش می‌کند، از تنظیمات حساب Google یا دستگاه خود استفاده کنید (تنظیمات > Google > تبلیغات)."]],
   ["تماس", ["برای هر پرسشی، به نشانی ایمیل توسعه‌دهنده که در صفحهٔ برنامه در Google Play آمده است بنویسید."]],
   ["تغییرات", ["ممکن است این صفحه را به‌روزرسانی کنیم. تاریخ به‌روزرسانی در بالای صفحه آمده است."]],
  ]};
L.fa = { P: "پاسخ‌ها، امتیازها و تنظیمات شما فقط روی دستگاه‌تان ذخیره می‌شوند و به سرورهای ما فرستاده نمی‌شوند. با حذف برنامه یا استفاده از «پاک کردن پیشرفت من» در تنظیمات پاک می‌شوند.",
         C: "این برنامه برای بزرگسالانی است که برای {EXAM} آماده می‌شوند و برای کودکان زیر ۱۳ سال در نظر گرفته نشده است.",
         D: "همچنین می‌توانید با مرجع حفاظت از داده‌های کشور خود تماس بگیرید، برای مثال {DPA}." };

T.so = { name: "Soomaali", title: "Siyaasadda asturnaanta", updated: "La cusboonaysiiyay", intro: "Boggan wuxuu sharxayaa xogta uu isticmaalo barnaamijka Android ee “Examen civique” (daabacaha: FDDev), sababta loo isticmaalo, iyo doorashooyinka aad leedahay. Barnaamijku waa madax-bannaan: kuma xirna hay'ad dowladeed, mana bixiyo wax shahaado ah.",
  s: [
   ["Akoon looma baahna, xog shakhsi ah lagama codsado", ["Uma baahnid inaad akoon samaysato. Barnaamijku weligii kuma weydiiyo magacaaga, cinwaanka iimaylkaaga, lambarka taleefankaaga ama dukumenti aqoonsi."]],
   ["Horumarkaagu wuxuu ku jiraa taleefankaaga", [""]],
   ["Soo dejinta su'aalaha", ["Marka ugu horreysa ee la furo, kadibna qiyaastii hal mar toddobaadkiiba, barnaamijku wuxuu su'aalaha ka soo dejiyaa server-keenna (oo ay martigeliso Supabase, gudaha Midowga Yurub). Sida xiriir kasta oo internet ah, cinwaanka IP-gaaga waa la farsameeyaa. Waxaan kaliya kaydinnaa raad qarsoon (hash) oo laga sameeyay, ugu badnaan laba saacadood, kaliya si looga hortago xadgudubka. Xog kale lama diro. Shirkadda martigelisa server-ka ayaa laga yaabaa inay cinwaanka IP-ga dhowr maalmood ku kaydiso diiwaannadeeda farsamo ee amniga."]],
   ["Xayaysiis (Google AdMob)", ["Barnaamijku waa bilaash, waxaana suurtogeliya xayaysiisyada Google AdMob. Google waxay isticmaali kartaa aqoonsiga xayaysiiska ee qalabkaaga, cinwaanka IP-gaaga iyo macluumaad farsamo si ay u muujiso xayaysiisyada, u cabbirto saameyntooda, ugana hortagto khiyaanada.", "Gudaha Aagga Dhaqaalaha Yurub, Boqortooyada Midowday iyo Swiiserlaand, waxaan ku weydiinnaa oggolaanshahaaga marka ugu horreysa ee la furo (foomka Google). Waad beddeli kartaa doorashadaada wakhti kasta adigoo gelaya Dejinta > Doorashooyinka asturnaanta xayaysiiska. Haddii aadan oggolaan, xayaysiisyada laguma habeeyo adiga.", "Siyaasadda Google: " + GP]],
   ["Tirakoob iyo warbixinnada burburka (Firebase)", ["Waxaan isticmaalnaa Firebase Analytics (tirakoobka isticmaalka, tusaale ahaan shaashadaha la furay, oo ku xiran aqoonsi aan kala sooc lahayn oo rakibidda gaar u ah) iyo Firebase Crashlytics (warbixinno farsamo marka barnaamijku burburo) si aan u hagaajinno barnaamijka. Xogtani kuma jiraan magacaaga iyo jawaabahaaga midkoodna."]],
   ["Waxyaabaha aannaan samayn", ["Ma iibinno wax xog ah.", "Ma gali karno xiriirradaada, sawirradaada, faylashaada ama goobta aad joogto.", "Akhrinta codka dheer waxay isticmaashaa nidaamka hadalka ee taleefankaaga, qalabka laftiisa."]],
   ["Carruurta", [""]],
   ["Xuquuqdaada", ["Sida uu dhigayo GDPR (xeerka Midowga Yurub ee ilaalinta xogta), waxaad codsan kartaa inaad aragto, saxdo ama tirtirto xogta adiga kugu saabsan, waadna diidi kartaa in la farsameeyo. Maadaama aannaan kaydin xog shakhsi ah oo ku xiran aqoonsigaaga, xogta badankeedu waxay ku jirtaa qalabkaaga, halkaas oo aad ka tirtiri karto. Xogta ay Google farsamayso, isticmaal dejinta akoonkaaga Google ama qalabkaaga (Dejinta > Google > Xayaysiis)."]],
   ["La xiriir", ["Su'aal kasta, u qor cinwaanka iimaylka horumariyaha ee ku qoran bogga barnaamijka ee Google Play."]],
   ["Isbeddellada", ["Waxaa laga yaabaa inaan cusboonaysiinno boggan. Taariikhda cusboonaysiinta waxay ku qoran tahay xagga sare."]],
  ]};
L.so = { P: "Jawaabahaaga, dhibcahaaga iyo dejintaada waxaa lagu kaydiyaa qalabkaaga oo keliya. Looma diro server-yadayada. Waa la tirtiraa marka aad barnaamijka ka saarto ama aad isticmaasho “Tirtir horumarkayga” ee ku jira Dejinta.",
         C: "Barnaamijku wuxuu u socdaa dadka waaweyn ee u diyaargaroobaya {EXAM}. Looguma talagelin carruurta ka yar 13 sano.",
         D: "Waxaad sidoo kale la xiriiri kartaa hay'adda ilaalinta xogta ee waddankaaga, tusaale ahaan {DPA}." };

T.ti = { name: "ትግርኛ", title: "ፖሊሲ ብሕትውና", updated: "ዝተሓደሰሉ ዕለት", intro: "እዚ ገጽ እዚ፡ እቲ ናይ Android ኣፕሊኬሽን “Examen civique” (ኣሕታሚ፡ FDDev) እንታይ ሓበሬታ ከም ዝጥቀም፡ ስለምንታይ፡ ከምኡውን እንታይ ምርጫታት ከም ዘለኩም ይገልጽ። እቲ ኣፕሊኬሽን ርእሱ ዝኸኣለ እዩ፡ ምስ ዝኾነ መንግስታዊ ትካል ኣይተኣሳሰርን፡ ዝኾነ ምስክር ወረቐት ድማ ኣይህብን።",
  s: [
   ["ኣካውንት የለን፡ ውልቃዊ ሓበሬታ ኣይሕተትን", ["ኣካውንት ምኽፋት ኣየድልየኩምን። እቲ ኣፕሊኬሽን ስምኩም፡ ኣድራሻ ኢመይልኩም፡ ቁጽሪ ተሌፎንኩም ወይ ሰነድ መንነት ፈጺሙ ኣይሓትትን።"]],
   ["ምዕባለኹም ኣብ ተሌፎንኩም ይተርፍ", [""]],
   ["ምውራድ ሕቶታት", ["ኣብ ቀዳማይ ምኽፋት፡ ድሕሪኡ ድማ ብግምት ኣብ ሰሙን ሓደ ግዜ፡ እቲ ኣፕሊኬሽን ነቶም ሕቶታት ካብ ሰርቨርና (ብ Supabase ኣብ ሕብረት ኤውሮጳ ዝተቐመጠ) የውርዶም። ከም ኣብ ኩሉ ምትእስሳር ኢንተርነት፡ ኣድራሻ IP ኹም ይስራሕ። ካብኡ ዝተመስጠረ (hash) ኣሰር ጥራይ፡ እንተበዝሔ ንኽልተ ሰዓት፡ ንምክልኻል ግጉይ ኣጠቓቕማ ጥራይ ንዕቅብ። ካልእ ዝኾነ ሓበሬታ ኣይለኣኽን። ኣቕራቢ ሰርቨርና ነቲ ኣድራሻ IP ንውሱናት መዓልታት ኣብ ቴክኒካዊ መዝገባት ድሕነቱ ክዕቅቦ ይኽእል።"]],
   ["መወዓውዒ (Google AdMob)", ["እቲ ኣፕሊኬሽን ብሓገዝ መወዓውዒታት Google AdMob ብነጻ ይቐርብ። Google መወዓውዒታት ንምርኣይ፡ ውጽኢቶም ንምዕቃንን ምትላል ንምቅላስን፡ መለለዪ መወዓውዒ መሳርሒኹም፡ ኣድራሻ IP ኹምን ቴክኒካዊ ሓበሬታን ክጥቀም ይኽእል።", "ኣብ ቁጠባዊ ዞባ ኤውሮጳ፡ ዓባይ ብሪጣንያን ስዊዘርላንድን፡ ኣብ ቀዳማይ ምኽፋት ፍቓድኩም ንሓትት (ቅጥዒ Google)። ምርጫኹም ኣብ ዝኾነ ግዜ ኣብ ቅጥዕታት > ምርጫታት ብሕትውና መወዓውዒ ክትቕይሩ ትኽእሉ ኢኹም። ፍቓድ እንተዘይሂብኩም፡ እቶም መወዓውዒታት ንዓኹም ተባሂሎም ኣይዳለዉን።", "ፖሊሲ Google፡ " + GP]],
   ["ስታቲስቲክስን ጸብጻባት ብልሽትን (Firebase)", ["ነቲ ኣፕሊኬሽን ንምምሕያሽ፡ Firebase Analytics (ስታቲስቲክስ ኣጠቓቕማ፡ ንኣብነት ዝተኸፍቱ ገጻት፡ ምስ ብዕድል ዝተፈጥረ መለለዪ ናይቲ ምጽዓን ዝተኣሳሰረ) ከምኡውን Firebase Crashlytics (እቲ ኣፕሊኬሽን ክበላሾ ከሎ ቴክኒካዊ ጸብጻባት) ንጥቀም። እዚ ሓበሬታ እዚ ስምኩም ኮነ መልስታትኩም ኣይሓዝን።"]],
   ["ዘይንገብሮ", ["ዝኾነ ሓበሬታ ኣይንሸጥን።", "ናብ ኣድራሻታት ርክብኩም፡ ስእልታትኩም፡ ፋይላትኩም ወይ ዘለኹምዎ ቦታ ምብጻሕ የብልናን።", "ብዓውታ ምንባብ ነቲ ናይ ተሌፎንኩም ናይ ጽሑፍ-ናብ-ድምጺ ስርዓት ኣብ ውሽጢ መሳርሒኹም ይጥቀም።"]],
   ["ቆልዑ", [""]],
   ["መሰላትኩም", ["ብመሰረት GDPR (ሕጊ ሕብረት ኤውሮጳ ብዛዕባ ሓለዋ ሓበሬታ)፡ ብዛዕባኹም ዘሎ ሓበሬታ ክትርእዩ፡ ከተእርምዎ ወይ ከተደምስስዎ ክትሓቱ፡ ከምኡውን ኣብ ምስራሑ ተቓውሞ ከተቕርቡ ትኽእሉ ኢኹም። ምስ መንነትኩም ዝተኣሳሰረ ውልቃዊ ሓበሬታ ስለ ዘይንዕቅብ፡ መብዛሕትኡ ሓበሬታ ኣብ መሳርሒኹም እዩ ዘሎ፡ ኣብኡ ድማ ክትድምስስዎ ትኽእሉ ኢኹም። ንዝኾነ ብ Google ዝስራሕ ሓበሬታ፡ ቅጥዕታት ኣካውንት Google ኹም ወይ መሳርሒኹም ተጠቐሙ (ቅጥዕታት > Google > መወዓውዒ)።"]],
   ["ርክብ", ["ንዝኾነ ሕቶ፡ ናብቲ ኣብ ገጽ Google Play ናይቲ ኣፕሊኬሽን ዝተጠቕሰ ኣድራሻ ኢመይል ናይቲ ሰራሒ ጽሓፉ።"]],
   ["ለውጥታት", ["ነዚ ገጽ እዚ ክንሕድሶ ንኽእል ኢና። ዕለት ምሕዳስ ኣብ ላዕሊ ተጠቒሱ ኣሎ።"]],
  ]};
L.ti = { P: "መልስታትኩም፡ ነጥብታትኩምን ቅጥዕታትኩምን ኣብ መሳርሒኹም ጥራይ እዮም ዝዕቀቡ። ናብ ሰርቨራትና ኣይለኣኹን። ነቲ ኣፕሊኬሽን እንተ ኣልጊስኩምዎ ወይ ኣብ ቅጥዕታት “ዳግም ምድላው” እንተ ተጠቒምኩም ይድምሰሱ።",
         C: "እዚ ኣፕሊኬሽን ን{EXAM} ንዝዳለዉ ዓበይቲ ሰባት ዝተሓሰበ እዩ። ንቖልዑ ትሕቲ 13 ዓመት ዝተሓሰበ ኣይኮነን።",
         D: "ከምኡውን ናብ ትካል ሓለዋ ሓበሬታ ሃገርኩም ክትቀርቡ ትኽእሉ ኢኹም፡ ንኣብነት {DPA}።" };

T.pl = { name: "Polski", title: "Polityka prywatności", updated: "Zaktualizowano", intro: "Ta strona wyjaśnia, jakie dane wykorzystuje aplikacja na Androida „Examen civique” (wydawca: FDDev), w jakim celu oraz jakie mają Państwo możliwości wyboru. Aplikacja jest niezależna: nie jest powiązana z żadnym organem administracji publicznej i nie wydaje żadnych zaświadczeń.",
  s: [
   ["Bez konta i bez danych osobowych", ["Nie muszą Państwo zakładać konta. Aplikacja nigdy nie prosi o imię i nazwisko, adres e-mail, numer telefonu ani dokument tożsamości."]],
   ["Postępy zostają w Państwa telefonie", [""]],
   ["Pobieranie pytań", ["Przy pierwszym uruchomieniu, a następnie mniej więcej raz w tygodniu, aplikacja pobiera pytania z naszego serwera (hostowanego przez Supabase w Unii Europejskiej). Jak przy każdym połączeniu z internetem przetwarzany jest Państwa adres IP. Przechowujemy jedynie jego zaszyfrowany skrót (hash) przez maksymalnie dwie godziny, wyłącznie w celu zapobiegania nadużyciom. Żadne inne dane nie są wysyłane. Nasz dostawca hostingu może przechowywać adres IP przez kilka dni w technicznych dziennikach bezpieczeństwa."]],
   ["Reklamy (Google AdMob)", ["Aplikacja jest bezpłatna dzięki reklamom wyświetlanym przez Google AdMob. Google może wykorzystywać identyfikator reklamowy urządzenia, adres IP i informacje techniczne, aby wyświetlać reklamy, mierzyć ich skuteczność i przeciwdziałać oszustwom.", "W Europejskim Obszarze Gospodarczym, Wielkiej Brytanii i Szwajcarii przy pierwszym uruchomieniu prosimy o zgodę (formularz Google). Wybór można w każdej chwili zmienić w menu Ustawienia > Ustawienia prywatności reklam. Bez zgody reklamy nie są spersonalizowane.", "Polityka Google: " + GP]],
   ["Statystyki i raporty o awariach (Firebase)", ["Korzystamy z Firebase Analytics (statystyki użytkowania, np. otwierane ekrany, powiązane z losowym identyfikatorem instalacji) oraz Firebase Crashlytics (raporty techniczne w razie awarii aplikacji), aby ulepszać aplikację. Dane te nie zawierają Państwa imienia ani odpowiedzi."]],
   ["Czego nie robimy", ["Nie sprzedajemy żadnych danych.", "Nie mamy dostępu do Państwa kontaktów, zdjęć, plików ani lokalizacji.", "Czytanie na głos korzysta z syntezatora mowy w telefonie, bezpośrednio na urządzeniu."]],
   ["Dzieci", [""]],
   ["Państwa prawa", ["Zgodnie z RODO mogą Państwo żądać dostępu do swoich danych, ich sprostowania lub usunięcia oraz wnieść sprzeciw wobec ich przetwarzania. Ponieważ nie przechowujemy danych osobowych powiązanych z Państwa tożsamością, większość danych znajduje się na urządzeniu, gdzie można je usunąć. W przypadku danych przetwarzanych przez Google prosimy skorzystać z ustawień konta Google lub urządzenia (Ustawienia > Google > Reklamy)."]],
   ["Kontakt", ["W razie pytań prosimy pisać na adres e-mail dewelopera podany na stronie aplikacji w Google Play."]],
   ["Zmiany", ["Możemy aktualizować tę stronę. Data aktualizacji jest podana na górze."]],
  ]};
L.pl = { P: "Państwa odpowiedzi, wyniki i ustawienia są zapisywane wyłącznie na urządzeniu. Nie są wysyłane na nasze serwery. Zostają usunięte po odinstalowaniu aplikacji lub użyciu opcji „Usuń postępy” w Ustawieniach.",
         C: "Aplikacja jest przeznaczona dla osób dorosłych przygotowujących się do {EXAM}. Nie jest przeznaczona dla dzieci poniżej 13. roku życia.",
         D: "Mogą Państwo również zwrócić się do organu ochrony danych w swoim kraju, na przykład: {DPA}." };

T.uk = { name: "Українська", title: "Політика конфіденційності", updated: "Оновлено", intro: "Ця сторінка пояснює, які дані використовує Android-застосунок «Examen civique» (видавець: FDDev), навіщо і який у вас є вибір. Застосунок незалежний: він не пов’язаний з жодним державним органом і не видає жодних сертифікатів.",
  s: [
   ["Без облікового запису та без особистих даних", ["Створювати обліковий запис не потрібно. Застосунок ніколи не запитує ваше ім’я, адресу електронної пошти, номер телефону чи документ, що посвідчує особу."]],
   ["Ваш прогрес залишається на вашому телефоні", [""]],
   ["Завантаження запитань", ["Під час першого запуску, а потім приблизно раз на тиждень застосунок завантажує запитання з нашого сервера (розміщеного Supabase в Європейському Союзі). Як і під час будь-якого з’єднання з інтернетом, обробляється ваша IP-адреса. Ми зберігаємо лише її зашифрований відбиток (хеш) щонайбільше дві години і лише для запобігання зловживанням. Жодні інші дані не надсилаються. Наш хостинг-провайдер може зберігати IP-адресу кілька днів у технічних журналах безпеки."]],
   ["Реклама (Google AdMob)", ["Застосунок безкоштовний завдяки рекламі Google AdMob. Google може використовувати рекламний ідентифікатор вашого пристрою, вашу IP-адресу та технічну інформацію, щоб показувати рекламу, вимірювати її ефективність і протидіяти шахрайству.", "У Європейській економічній зоні, Великій Британії та Швейцарії під час першого запуску ми просимо вашої згоди (форма Google). Ви можете будь-коли змінити свій вибір у меню Налаштування > Параметри конфіденційності реклами. Без згоди реклама не персоналізується.", "Політика Google: " + GP]],
   ["Статистика та звіти про збої (Firebase)", ["Ми використовуємо Firebase Analytics (статистика використання, наприклад відкриті екрани, пов’язана з випадковим ідентифікатором встановлення) і Firebase Crashlytics (технічні звіти в разі збою застосунку), щоб покращувати застосунок. Ці дані не містять ні вашого імені, ні ваших відповідей."]],
   ["Чого ми не робимо", ["Ми не продаємо жодних даних.", "Ми не маємо доступу до ваших контактів, фото, файлів чи місцезнаходження.", "Читання вголос використовує синтезатор мовлення вашого телефона безпосередньо на пристрої."]],
   ["Діти", [""]],
   ["Ваші права", ["Відповідно до GDPR ви можете вимагати доступу до своїх даних, їх виправлення чи видалення, а також заперечити проти їх обробки. Оскільки ми не зберігаємо персональних даних, пов’язаних з вашою особою, більшість даних зберігається на вашому пристрої, де ви можете їх видалити. Щодо даних, які обробляє Google, скористайтеся налаштуваннями свого облікового запису Google або пристрою (Налаштування > Google > Реклама)."]],
   ["Контакти", ["З будь-яких питань пишіть на адресу електронної пошти розробника, зазначену на сторінці застосунку в Google Play."]],
   ["Зміни", ["Ми можемо оновлювати цю сторінку. Дату оновлення вказано вгорі."]],
  ]};
L.uk = { P: "Ваші відповіді, результати та налаштування зберігаються лише на вашому пристрої. Вони не надсилаються на наші сервери і видаляються, якщо ви видалите застосунок або скористаєтеся функцією «Стерти мій прогрес» в налаштуваннях.",
         C: "Застосунок призначений для дорослих, які готуються до {EXAM}. Він не призначений для дітей віком до 13 років.",
         D: "Ви також можете звернутися до органу із захисту даних вашої країни, наприклад: {DPA}." };

T.et = { name: "Eesti", title: "Privaatsuspoliitika", updated: "Uuendatud", intro: "Sellel lehel selgitatakse, milliseid andmeid kasutab Androidi rakendus „Examen civique“ (väljaandja: FDDev), miks ja millised valikud teil on. Rakendus on sõltumatu: see ei ole seotud ühegi riigiasutusega ega väljasta tõendeid.",
  s: [
   ["Kontot ega isikuandmeid ei küsita", ["Te ei pea kontot looma. Rakendus ei küsi kunagi teie nime, e-posti aadressi, telefoninumbrit ega isikut tõendavat dokumenti."]],
   ["Teie edusammud jäävad teie telefoni", [""]],
   ["Küsimuste allalaadimine", ["Esimesel käivitamisel ja seejärel umbes kord nädalas laadib rakendus küsimused alla meie serverist (seda majutab Supabase Euroopa Liidus). Nagu iga internetiühenduse puhul, töödeldakse teie IP-aadressi. Säilitame sellest ainult krüpteeritud (räsitud) sõrmejälje kõige rohkem kaks tundi ja üksnes kuritarvituste ennetamiseks. Muid andmeid ei saadeta. Meie majutusteenuse pakkuja võib säilitada IP-aadressi mõne päeva oma tehnilistes turvalogides."]],
   ["Reklaamid (Google AdMob)", ["Rakendus on tasuta tänu Google AdMobi kuvatavatele reklaamidele. Google võib kasutada teie seadme reklaami-ID-d, teie IP-aadressi ja tehnilist teavet, et reklaame kuvada, nende tulemuslikkust mõõta ja pettusi tõkestada.", "Euroopa Majanduspiirkonnas, Ühendkuningriigis ja Šveitsis küsime esimesel käivitamisel teie nõusolekut (Google'i vorm). Saate oma valikut igal ajal muuta jaotises Seaded > Reklaamide privaatsusvalikud. Ilma nõusolekuta ei ole reklaamid isikupärastatud.", "Google'i privaatsuspoliitika: " + GP]],
   ["Statistika ja krahhiaruanded (Firebase)", ["Kasutame rakenduse täiustamiseks Firebase Analyticsit (kasutusstatistika, näiteks avatud ekraanid, mis on seotud installi juhusliku ID-ga) ja Firebase Crashlyticsit (tehnilised aruanded rakenduse krahhi korral). Need andmed ei sisalda teie nime ega vastuseid."]],
   ["Mida me ei tee", ["Me ei müü mingeid andmeid.", "Meil puudub juurdepääs teie kontaktidele, fotodele, failidele ja asukohale.", "Ettelugemine kasutab teie telefoni enda kõnesünteesi otse seadmes."]],
   ["Lapsed", [""]],
   ["Teie õigused", ["Isikuandmete kaitse üldmääruse (GDPR) alusel võite taotleda juurdepääsu oma andmetele, nende parandamist või kustutamist ning esitada vastuväiteid nende töötlemisele. Kuna me ei säilita teie isikuga seotud isikuandmeid, on enamik andmeid teie seadmes, kus saate need kustutada. Google'i töödeldavate andmete puhul kasutage oma Google'i konto või seadme seadeid (Seaded > Google > Reklaamid)."]],
   ["Kontakt", ["Küsimuste korral kirjutage arendaja e-posti aadressile, mis on märgitud rakenduse Google Play lehel."]],
   ["Muudatused", ["Võime seda lehte uuendada. Uuendamise kuupäev on näidatud üleval."]],
  ]};
L.et = { P: "Teie vastused, tulemused ja seaded salvestatakse ainult teie seadmesse. Neid ei saadeta meie serveritesse. Need kustutatakse, kui eemaldate rakenduse või kasutate seadetes valikut „Kustuta minu edenemine“.",
         C: "Rakendus on mõeldud täiskasvanutele, kes valmistuvad {EXAM}. See ei ole mõeldud alla 13-aastastele lastele.",
         D: "Võite pöörduda ka oma riigi andmekaitseasutuse poole, näiteks: {DPA}." };

// Languages whose s[7] has no CNIL sentence: L.D is appended without cutting (nl cuts " Zie ook hieronder.").
const NO_CUT = new Set(["nl", "sv", "fi", "fa", "so", "ti", "pl", "uk", "et"]);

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
  // examByLang: exam name written to fit each language's C sentence (case, word order); falls back to exam.
  medborgarskapsprov: { app: "Medborgarskapsprov Övning", exam: "Swedish citizenship (medborgarskapsprov)", dpa: link("IMY", "www.imy.se"),
          examByLang: {
            sv: "medborgarskapsprovet", en: "Swedish citizenship (medborgarskapsprov)", ar: "المواطنة السويدية (medborgarskapsprov)",
            fa: "آزمون شهروندی سوئد (medborgarskapsprov)", so: "imtixaanka dhalashada Iswiidhan (medborgarskapsprov)",
            ti: "ፈተና ዜግነት ሽወደን (medborgarskapsprov)", pl: "szwedzkiego egzaminu na obywatelstwo (medborgarskapsprov)",
            tr: "İsveç vatandaşlık (medborgarskapsprov)", es: "de ciudadanía sueca (medborgarskapsprov)",
            uk: "шведського іспиту на громадянство (medborgarskapsprov)", fi: "Ruotsin kansalaisuuskokeeseen (medborgarskapsprov)" },
          order: ["sv", "en", "ar", "fa", "so", "ti", "pl", "tr", "es", "uk", "fi"], brand: ["#005293", "#9CCBF2"] },
  kansalaisuuskoe: { app: "Kansalaisuuskoe Harjoitus", exam: "Finnish citizenship (kansalaisuuskoe)", dpa: link("Tietosuojavaltuutetun toimisto", "tietosuoja.fi"),
          examByLang: {
            fi: "kansalaisuuskokeeseen", sv: "det finska medborgarskapsprovet (kansalaisuuskoe)", en: "Finnish citizenship (kansalaisuuskoe)",
            ru: "на финское гражданство (kansalaisuuskoe)", et: "Soome kodakondsuseksamiks (kansalaisuuskoe)",
            ar: "الجنسية الفنلندية (kansalaisuuskoe)", so: "imtixaanka dhalashada Finland (kansalaisuuskoe)",
            uk: "фінського іспиту на громадянство (kansalaisuuskoe)", fa: "آزمون شهروندی فنلاند (kansalaisuuskoe)",
            tr: "Finlandiya vatandaşlık (kansalaisuuskoe)", zh: "kansalaisuuskoe（芬兰入籍）" },
          order: ["fi", "sv", "en", "ru", "et", "ar", "so", "uk", "fa", "tr", "zh"], brand: ["#003580", "#AFC6F2"] },
};

for (const [dir, a] of Object.entries(APPS)) {
  const out = {};
  for (const k of a.order) {
    const t = structuredClone(T[k]); const l = L[k];
    const fill = (s) => s.replaceAll("{EXAM}", a.examByLang?.[k] ?? a.exam).replaceAll("{DPA}", a.dpa);
    t.intro = t.intro.replace("Examen civique", a.app);
    t.s[1][1] = [l.P];
    t.s[6][1] = [fill(l.C)];
    const r = t.s[7][1][0];
    const cut = k === "nl" ? r.indexOf(" Zie ook hieronder.") : NO_CUT.has(k) ? -1 : Math.max(r.lastIndexOf(". ", r.indexOf("cnil")), r.lastIndexOf("。", r.indexOf("cnil")), r.lastIndexOf(").", r.indexOf("cnil") ));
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
