// Rangovų puslapiai lietuviškai. secs: [antraštė, HTML]; {CALC} – skaičiuoklė, {FILE} – šablono atsisiuntimo blokas.
module.exports = {
  common: {
    nav: 'Rangovams', idxTitle: 'Rangovams: sąmatos šablonas, antkainis, valandos kaina', idxDesc: 'Nemokami įrankiai statybos ir remonto rangovams: sąmatos pavyzdys Excel, antkainio ir maržos skaičiuoklė, darbo valandos kaina, kiekių skaičiavimas iš brėžinių.',
    idxH1: 'Įrankiai rangovams', idxLead: 'Kaip suskaičiuoti darbą, kad kaina būtų konkurencinga, o jums liktų uždarbio. Šablonas, skaičiuoklės ir trumpi paaiškinimai.',
    homeH: 'Rangovams', homeP: 'Darbų kainos, sąmatos šablonas, antkainis, valandos kaina ir kiekiai iš brėžinių.', more: 'Kiti puslapiai rangovams', ai: 'DI sukurtas vaizdas',
    dl: 'Atsisiųsti šabloną (Excel)', dlNote: 'Nemokamai, be registracijos. Veikia „Excel“, „Google Sheets“ ir „LibreOffice“.'
  },
  template: {
    title: 'Sąmatos pavyzdys Excel: nemokamas šablonas statybos darbams', card: 'Excel šablonas su formulėmis ir pasiūlymo lapu',
    desc: 'Nemokamas sąmatos pavyzdys Excel formatu statybos ir remonto darbams: kiekiai, darbai, medžiagos, pridėtinės išlaidos, pelnas, PVM ir komercinio pasiūlymo lapas.',
    h1: 'Sąmatos pavyzdys ir šablonas Excel', alt: 'Rangovas prie nešiojamojo kompiuterio su brėžiniais remontuojamoje patalpoje',
    lead: 'Šablonas, kurį galite pildyti iš karto: įrašote matmenis, kiekius ir savo kainas, o sumos, pridėtinės išlaidos, pelnas ir PVM susiskaičiuoja patys.',
    secs: [
      ['Atsisiųskite', '{FILE}'],
      ['Kas yra šablone', '<ul class="list"><li><b>Kiekiai.</b> Įrašote kambario ilgį, plotį, aukštį ir angas – gaunate grindų, lubų ir sienų plotą bei perimetrą.</li><li><b>Sąmata.</b> Darbai suskirstyti skyriais. Kiekvienoje eilutėje atskirai darbo ir medžiagų kaina.</li><li><b>Pasiūlymas.</b> Vienas lapas klientui: suma, kas įtraukta, kas neįtraukta, terminas ir mokėjimo tvarka.</li></ul><p>Šablone įrašytas nedidelio vonios remonto pavyzdys. <b>Kainos jame – tik pavyzdys</b>, kad matytumėte, kaip veikia formulės. Pakeiskite jas savo kainomis.</p>'],
      ['Kaip užpildyti', '<ol class="list"><li>Lape „Kiekiai“ surašykite patalpas ir angas.</li><li>Lape „Sąmata“ palikite reikalingus darbus, kitus ištrinkite, trūkstamus pridėkite nukopijavę eilutę.</li><li>Įrašykite kiekį, darbo kainą ir medžiagų kainą už vienetą.</li><li>Apačioje nurodykite pridėtines išlaidas, pelną, rezervą ir PVM procentais.</li><li>Lape „Pasiūlymas“ įrašykite kliento duomenis ir tai, kas į kainą neįeina.</li></ol>'],
      ['Ką geroje sąmatoje mato klientas', '<ul class="list"><li>Kiekvieną darbą su kiekiu ir vienetu, ne vieną eilutę „vonios remontas“.</li><li>Darbą ir medžiagas atskirai, kad galėtų pasirinkti pigesnes plyteles nepradėdamas derybų dėl jūsų darbo.</li><li>Paruošiamuosius darbus: gruntavimą, lyginimą, hidroizoliaciją, uždengimą, šiukšlių išvežimą.</li><li>Kas neįtraukta. Šis sąrašas dažniausiai ir apsaugo nuo ginčų.</li><li>Kiek dienų pasiūlymas galioja.</li></ul>']
    ],
    faq: [['Kuo sąmata skiriasi nuo komercinio pasiūlymo?', 'Sąmata parodo, iš ko susideda kaina: darbai, kiekiai, medžiagos. Komercinis pasiūlymas – trumpas dokumentas klientui su galutine suma, terminu ir sąlygomis. Dažniausiai siunčiami abu.'],
      ['Ar rodyti klientui savo pelno procentą?', 'Nebūtina. Daugelis rangovų pridėtines išlaidas ir pelną įskaičiuoja į eilučių kainas, o šabloną su procentais pasilieka sau.'],
      ['Ar šablonas tinka dideliam objektui?', 'Butui ar namo remontui – taip. Konkursams dažnai reikalaujama užsakovo formos ar sąmatų programos, todėl pirma perskaitykite pirkimo sąlygas.']]
  },
  markup: {
    title: 'Antkainio ir maržos skaičiuoklė rangovams: kuo jie skiriasi', card: 'Kodėl 20 % antkainis nėra 20 % marža',
    desc: 'Nemokama antkainio ir maržos skaičiuoklė: įveskite savikainą ir gaukite pardavimo kainą, pelną, antkainį ir maržą. Su lentele ir pavyzdžiais rangovams.',
    h1: 'Antkainio ir maržos skaičiuoklė', alt: 'Rangovas vakare skaičiuoja čekius prie atvirų darbinio furgono durų',
    lead: 'Pridėjote 20 % ir manote, kad uždirbsite 20 %? Iš tikrųjų – 16,7 %. Įveskite savo skaičius ir pamatysite abu procentus.',
    secs: [
      ['', '{CALC}'],
      ['Kuo skiriasi antkainis ir marža', '<p><b>Antkainis</b> skaičiuojamas nuo savikainos, <b>marža</b> – nuo pardavimo kainos. Pelnas eurais tas pats, procentai skirtingi.</p><p>Pavyzdys: darbas kainuoja 1 000 €, parduodate už 1 200 €. Pelnas 200 €. Antkainis – 200 ÷ 1 000 = 20 %. Marža – 200 ÷ 1 200 = 16,7 %.</p><ul class="list"><li>Kaina iš antkainio = savikaina × (1 + antkainis).</li><li>Kaina iš maržos = savikaina ÷ (1 − marža).</li></ul>'],
      ['Lentelė', '{TABLE}'],
      ['Kur rangovai praranda pelną', '<ul class="list"><li>Į savikainą įrašo tik medžiagas ir atlyginimus, o kuras, įrankiai, draudimas, telefonas ir buhalterija lieka „iš pelno“.</li><li>Nori 20 % maržos, bet prideda 20 % antkainį.</li><li>Nuolaidą duoda nuo kainos: 10 % nuolaida, kai marža 16,7 %, suvalgo 60 % pelno.</li><li>PVM palaiko savo pinigais. Skaičiuokite be PVM ir pridėkite jį pabaigoje.</li></ul>']
    ],
    faq: [['Kokį antkainį dėti statybos darbams?', 'Vieno teisingo skaičiaus nėra. Pirma suskaičiuokite, kiek per metus kainuoja įmonės išlaikymas ir kokią dalį apyvartos tai sudaro. Antkainis turi padengti šias išlaidas ir palikti pelną, net jei kuris nors darbas užtruks ilgiau.'],
      ['Ar dėti antkainį medžiagoms?', 'Dažniausiai taip: medžiagas reikia išsirinkti, užsakyti, parvežti, sandėliuoti ir atsakyti už broką. Svarbu, kad klientas iš anksto žinotų kainą, o ne pamatytų ją sąskaitoje.'],
      ['Ar skaičiuoti su PVM?', 'Ne. PVM nėra jūsų pajamos. Savikainą ir kainą skaičiuokite be PVM, o PVM pridėkite prie galutinės sumos.']]
  },
  hourly: {
    title: 'Darbo valandos kaina: skaičiuoklė statybos ir remonto meistrams', card: 'Kiek turi kainuoti jūsų darbo valanda',
    desc: 'Apskaičiuokite darbo valandos kainą rangovui ar meistrui: atlyginimas su mokesčiais, transportas, įrankiai, biuras, apmokamos valandos ir pelnas.',
    h1: 'Darbo valandos kainos skaičiuoklė', alt: 'Du darbininkai anksti ryte iškrauna įrankius prie renovuojamo namo',
    lead: 'Valandos kaina nėra atlyginimas, padalytas iš 168. Į ją turi tilpti mokesčiai, furgonas, įrankiai, atostogos ir valandos, už kurias niekas nemoka.',
    secs: [
      ['', '{CALC}'],
      ['Kodėl tik apie 130 valandų', '<p>Per metus yra apie 250 darbo dienų. Atėmus 20 atostogų ir 5 ligos dienas, lieka 225 dienos, t. y. 1 800 valandų, arba 150 per mėnesį.</p><p>Dalį jų praleidžiate kelyje, prie sąmatų, parduotuvėje ir taisydami smulkmenas. Jei tai 10–15 %, klientai apmoka maždaug <b>130 valandų per mėnesį</b>. Stebėkite savo valandas bent mėnesį ir įrašykite tikrą skaičių.</p>'],
      ['Ką įtraukti', '<ul class="list"><li><b>Darbuotojas:</b> visa darbo vietos kaina, ne suma „į rankas“.</li><li><b>Transportas ir įrankiai:</b> furgono nuoma ar nusidėvėjimas, kuras, draudimas, diskai, grąžtai, remontas.</li><li><b>Įmonė:</b> buhalterija, telefonas, reklama, civilinės atsakomybės draudimas, sandėlis, jūsų paties laikas tvarkant užsakymus.</li><li><b>Pelnas:</b> tai ne jūsų atlyginimas. Iš jo dengiami vėluojantys mokėjimai ir perkama nauja įranga.</li></ul>'],
      ['Valanda ar kaina už m²', '<p>Klientui patogiau kaina už m² ar už visą darbą, o jums reikia žinoti valandas. Pavyzdžiui, jei per dieną vienas meistras suklijuoja 8 m² plytelių, o valandos kaina 25 €, diena kainuoja 200 €, taigi vienas m² – 25 €. Paruošimą, siūles ir pjovimą skaičiuokite atskirai.</p>']
    ],
    faq: [['Ar į valandos kainą įtraukti medžiagas?', 'Ne. Medžiagas rašykite atskiromis eilutėmis. Kitaip sunku palyginti darbus ir paaiškinti klientui, už ką jis moka.'],
      ['Ką daryti, jei konkurentas dirba pigiau?', 'Pasižiūrėkite, ar jis įskaičiavo paruošimą, šiukšles, garantiją ir mokesčius. Dažnai pigesnis pasiūlymas tiesiog trumpesnis. Aiškus sąrašas, kas įtraukta, padeda labiau nei nuolaida.'],
      ['Kaip dažnai perskaičiuoti?', 'Bent kartą per metus ir kaskart, kai keičiasi atlyginimai, mokesčiai, kuro kaina ar darbuotojų skaičius.']]
  },
  prices: {
    title: 'Statybos darbų kainos 2026: apdailos įkainiai už m²', card: 'Plytelės, tinkas, dažymas, grindys – įkainiai su šaltiniais',
    desc: 'Statybos ir apdailos darbų kainos Lietuvoje 2026 m.: plytelių klijavimas, tinkavimas, glaistymas, dažymas, grindys, elektra ir santechnika. Su šaltiniais.',
    h1: 'Statybos ir apdailos darbų kainos', alt: 'Rangovas vonios kambaryje aptaria darbų kainas su buto savininku',
    lead: 'Kiek Lietuvoje kainuoja apdailos darbai, kai dirbama tvarkingai, o ne pigiausiai. Kainos tik už darbą, be medžiagų. Tikrinta 2026 m. gruodį.',
    secs: [
      ['Darbų kainų lentelė', '{RATES_LT}'],
      ['Kaip skaityti šias kainas', '<ul class="list"><li><b>Tai viršutinė rinkos dalis.</b> Žemiausių skelbimų įkainių neėmėme. <a href="https://vidausapdailavilnius.lt/" rel="nofollow noopener" target="_blank">19 Vilniaus kainų šaltinių palyginime</a> plytelių klijavimo mediana – 25 €/m², tinkavimo – 10,5 €/m², laminato klojimo – 9 €/m².</li><li><b>PVM.</b> Dauguma kainoraščių nenurodo, ar kaina su PVM. Prieš lygindami pasiūlymus to paklauskite.</li><li><b>Dalis kainų – „nuo“.</b> Mažas plotas, kreivos sienos ar daug kampų kainą padidina.</li><li><b>Medžiagos neįskaičiuotos.</b> Klijai, gruntas, glaistas ir profiliai skaičiuojami atskirai.</li></ul>'],
      ['Kiek kainuoja visas butas ar vonia', '<p>Vilniaus įmonė <a href="https://vidausapdailavilnius.lt/" rel="nofollow noopener" target="_blank">„Vidaus Apdaila Vilnius“</a> nurodo tokias 2026 m. orientacines sumas:</p><ul class="list"><li>naujo buto įrengimas nuo dalinės apdailos – darbas nuo 180 €/m², su medžiagomis iki raktų dažniausiai 300–600 €/m²;</li><li>3–5 m² vonios remontas su medžiagomis – 3 000–6 000 €;</li><li>5–8 m² vonios – 6 000–10 000 €.</li></ul><p>Brangesniuose projektuose, su naujomis inžinerinėmis sistemomis ir baldų montavimu, <a href="https://apdaila.lt/naudinga/buto-remonto-ir-apdailos-kainos-2026/" rel="nofollow noopener" target="_blank">„Apdaila.lt“</a> rašo apie 700–2 000 €/m².</p>'],
      ['Kodėl to paties darbo kaina skiriasi', '<ul class="list"><li>Pagrindas: kreivą sieną pirma reikia išlyginti, ir tai atskiras darbas.</li><li>Kiekis: 5 m² vonia už kvadratą kainuoja brangiau negu 60 m² grindys.</li><li>Formatas ir raštas: didelės plytelės, eglutė ir 45° kampai užima daugiau laiko.</li><li>Priėjimas: aukštas be lifto, parkavimas centre, darbas gyvenamame bute.</li><li>Kas įeina: uždengimas, šiukšlių išvežimas, garantija, sąskaita.</li></ul>'],
      ['Pavyzdys: vonios sienų plytelės', '<p>20 m² sienų, 30–80 cm plytelės, šešios skylės vamzdžiams (po 5 €), du 45° kampai po 2,5 m:</p><ul class="list"><li>hidroizoliacija 6 m² × 10 € = 60 €;</li><li>plytelių klijavimas 20 m² × 40 € = 800 €;</li><li>kampai 5 m × 20 € = 100 €;</li><li>skylės 6 × 5 € = 30 €.</li></ul><p><b>Iš viso už darbą – 990 €</b>, dar be medžiagų ir sienų lyginimo. Savo objektui skaičiuokite <a href="/lt/contractors/estimate-template/">sąmatos šablone</a>.</p>'],
      ['Jei esate rangovas', '<p>Svetima kaina netinka, jei ji nepadengia jūsų išlaidų. Pirma pasiskaičiuokite <a href="/lt/contractors/hourly-rate-calculator/">savo valandos kainą</a>, tada patikrinkite, kiek m² padarote per dieną, ir tik tada lyginkite su lentele.</p>']
    ],
    faq: [['Kiek kainuoja plytelių klijavimas už m²?', '2026 m. kainoraščiuose standartinių 30–80 cm plytelių klijavimas dažnai kainuoja apie 40 €/m² be medžiagų. Vilniaus kainų palyginime mediana mažesnė – 25 €/m². Didelio formato plytelės – 50–70 €/m².'],
      ['Ar į kainą įeina medžiagos?', 'Ne. Lentelėje – tik darbas. Klijai, gruntas, glaistas, juostos ir silikonas skaičiuojami atskirai.'],
      ['Ar kainos su PVM?', 'Dauguma šaltinių to nenurodo. Todėl prašykite pasiūlymo, kuriame atskirai parašyta suma be PVM ir su PVM.'],
      ['Kodėl skelbimuose kainos perpus mažesnės?', 'Skelbime dažnai rašoma „nuo“ – paprasčiausiam darbui dideliame plote. Pasitikrinkite, ar įeina pagrindo paruošimas, uždengimas, šiukšlės, garantija ir sąskaita.']]
  },
  estimate: {
    title: 'Kaip sudaryti statybos darbų sąmatą: 8 žingsniai ir klaidos', card: 'Nuo apžiūros iki pasiūlymo klientui',
    desc: 'Kaip sudaryti sąmatą statybos ar remonto darbams: apžiūra, kiekiai, darbai, medžiagos, pridėtinės išlaidos, pelnas ir rezervas. Su pavyzdžiu ir dažniausiomis klaidomis.',
    h1: 'Kaip sudaryti statybos darbų sąmatą', alt: 'Statybininkas lazeriniu matuokliu matuoja tuščią butą prieš remontą',
    lead: 'Dauguma nuostolingų darbų tokie tampa dar prieš prasidedant: kažkas pamiršta, kiekis atspėtas, rezervo nėra. Ši tvarka padeda to išvengti.',
    secs: [
      ['Žingsnis po žingsnio', '<ol class="gsteps"><li><h3>Apžiūrėkite objektą</h3><p>Fotografuokite kiekvieną sieną, grindis, lubas, skydinę ir vamzdžius. Pridėkite 2 m liniuotę: kreiva siena reiškia papildomą darbą. Paklauskite apie liftą, parkavimą ir valandas, kuriomis galima triukšmauti.</p></li><li><h3>Susitarkite, ko klientas nori</h3><p>Užsirašykite, kas perka plyteles, sanitariją ir duris, kokia bus apdaila ir iki kada reikia baigti.</p></li><li><h3>Suskaičiuokite kiekius</h3><p>Grindys, sienos be angų, lubos, perimetras, taškai. Kiekius skaičiuokite iš brėžinio ir patikrinkite vietoje.</p></li><li><h3>Surašykite visus darbus eilės tvarka</h3><p>Ardymas, išvežimas, paruošimas, inžineriniai darbai, lyginimas, izoliacija, apdaila, valymas. Mintyse pereikite dieną po dienos – taip pastebėsite, kas praleista.</p></li><li><h3>Įkainokite darbą</h3><p>Įvertinkite valandas ir padauginkite iš savo valandos kainos arba naudokite savo įkainius už m², patikrintus ankstesniuose objektuose.</p></li><li><h3>Įkainokite medžiagas</h3><p>Pridėkite atraižas, gruntą, tvirtinimo detales, juostas, silikoną ir pristatymą. Pasitikrinkite šios savaitės kainas.</p></li><li><h3>Pridėkite pridėtines išlaidas, pelną ir rezervą</h3><p>Sename name rezervas ypač svarbus: po senomis plytelėmis ar grindimis dažnai laukia staigmena. Klientui aiškiai parašykite, kada rezervas naudojamas.</p></li><li><h3>Parašykite, kas neįtraukta</h3><p>Nurodykite pasiūlymo galiojimą, mokėjimo etapus ir kaip skaičiuojami papildomi darbai.</p></li></ol>'],
      ['Kaip iš savikainos gaunama kaina', '<table><tbody><tr><td>Darbai ir medžiagos</td><td class="n">1 000 €</td></tr><tr><td>Pridėtinės išlaidos, 15 %</td><td class="n">150 €</td></tr><tr><td>Pelnas, 10 % nuo 1 150 €</td><td class="n">115 €</td></tr><tr><td><b>Kaina be PVM</b></td><td class="n"><b>1 265 €</b></td></tr></tbody></table><p class="note" style="margin-top:12px">Procentai – pavyzdys. Savo skaičius rasite pasiskaičiavę <a href="/lt/contractors/hourly-rate-calculator/">valandos kainą</a> ir <a href="/lt/contractors/markup-margin-calculator/">antkainį</a>.</p>'],
      ['Kas dažniausiai pamirštama', '<ul class="list"><li>Grindų, durų ir lifto uždengimas.</li><li>Šiukšlių konteineris ir nešimas laiptais.</li><li>Gruntavimas tarp sluoksnių.</li><li>Angokraščiai, kampuočiai, profiliai.</li><li>Džiūvimo laikas, kai brigada negali dirbti.</li><li>Durų pjaustymas pakilus grindims.</li><li>Galutinis valymas ir smulkūs taisymai po pridavimo.</li></ul>'],
      ['Kodėl prarandami užsakymai', '<ul class="list"><li>Pasiūlymas ateina per vėlai. Klientas jau susitarė su tuo, kuris atsakė pirmas.</li><li>Viena suma be paaiškinimo. Klientas neturi kaip palyginti, todėl lygina tik kainą.</li><li>Neaišku, kas neįtraukta, ir tai kelia nepasitikėjimą.</li><li>Po išsiuntimo niekas nepaskambina ir nepaklausia, ar liko klausimų.</li></ul>']
    ],
    faq: [['Kiek laiko trunka sudaryti sąmatą?', 'Vienam kambariui ar voniai – kelias valandas, butui dažniausiai visą darbo dieną, jei kiekius skaičiuojate patys. Šablonas ir savo įkainių sąrašas laiką gerokai sutrumpina.'],
      ['Ar imti pinigus už sąmatą?', 'Trumpą preliminarią kainą dauguma pateikia nemokamai. Už išsamią sąmatą su kiekiais galima prašyti užmokesčio ir atskaityti jį, jei klientas užsako darbus. Svarbiausia pasakyti iš anksto.'],
      ['Koks rezervas normalus?', 'Dažnai skaičiuojama 5–10 % naujos statybos apdailai ir 10–15 % seno būsto remontui. Kuo mažiau matote prieš pradėdami, tuo didesnio rezervo reikia.']]
  },
  takeoff: {
    title: 'Kiekių skaičiavimas iš brėžinių: kaip sudaryti žiniaraštį', card: 'Plotai, perimetrai ir kiekiai be klaidų',
    desc: 'Kaip iš brėžinių suskaičiuoti darbų kiekius: mastelis, grindų, sienų ir lubų plotas, angos, perimetras ir kiekių žiniaraštis. Su kambario pavyzdžiu.',
    h1: 'Kaip iš brėžinių suskaičiuoti kiekius', alt: 'Ranka geltonu žymekliu spalvina kambarį popieriniame buto plane',
    lead: 'Jei kiekis neteisingas, neteisinga ir kaina, kad ir kokie geri jūsų įkainiai. Štai paprasta tvarka, kuri tinka ir butui, ir namui.',
    secs: [
      ['Žingsnis po žingsnio', '<ol class="gsteps"><li><h3>Patikrinkite mastelį</h3><p>Pasirinkite vieną žinomą matmenį, pavyzdžiui, durų plotį, ir pamatuokite jį brėžinyje. PDF failai spausdinant dažnai sumažinami, todėl M 1:50 gali nebebūti 1:50.</p></li><li><h3>Sunumeruokite patalpas</h3><p>Tais pačiais numeriais žymėkite ir plane, ir lentelėje. Suskaičiuotą patalpą nuspalvinkite.</p></li><li><h3>Suskaičiuokite grindis ir lubas</h3><p>Ilgis × plotis. Netaisyklingą patalpą padalykite į stačiakampius.</p></li><li><h3>Suskaičiuokite sienas</h3><p>Perimetras × aukštis, tada atimkite angas. Aukštį imkite iš pjūvio, ne iš plano.</p></li><li><h3>Suskaičiuokite ilgius ir vienetus</h3><p>Grindjuostės, kampuočiai, angokraščiai, siūlės – metrais. Durys, rozetės, šviestuvai – vienetais.</p></li><li><h3>Surašykite į žiniaraštį</h3><p>Kiekvienam darbui – pavadinimas, vienetas, kiekis ir iš kurios patalpos jis paimtas. Atraižas rašykite atskirai, prie medžiagų.</p></li><li><h3>Pasitikrinkite kitu būdu</h3><p>Visų patalpų grindų suma turi būti artima buto plotui iš dokumentų. Jei skiriasi daugiau nei keliais procentais, ieškokite klaidos.</p></li></ol>'],
      ['Pavyzdys: kambarys 4 × 3 m, aukštis 2,7 m', '<table><tbody><tr><td>Grindys ir lubos: 4 × 3</td><td class="n">po 12,0 m²</td></tr><tr><td>Sienos: 2 × (4 + 3) × 2,7</td><td class="n">37,8 m²</td></tr><tr><td>Durys 0,9 × 2,1 ir langas 1,5 × 1,4</td><td class="n">− 4,0 m²</td></tr><tr><td><b>Sienos be angų</b></td><td class="n"><b>33,8 m²</b></td></tr><tr><td>Grindjuostės: 14 − 0,9</td><td class="n">13,1 m</td></tr></tbody></table><p class="note" style="margin-top:12px">Tokią lentelę su formulėmis rasite <a href="/lt/contractors/estimate-template/">sąmatos šablone</a>, lape „Kiekiai“.</p>'],
      ['Dažniausios klaidos', '<ul class="list"><li>Matuojama iš PDF nepatikrinus mastelio.</li><li>Angos atimtos, bet pamiršti angokraščiai.</li><li>Tas pats plotas suskaičiuotas du kartus: ir kambaryje, ir koridoriuje.</li><li>Atraižos įskaičiuotos į darbo kiekį. Darbas skaičiuojamas pagal tikrą plotą, medžiaga – su atraižomis.</li><li>Nesugretinti planas, pjūvis ir specifikacija, nors jie kartais prieštarauja vienas kitam.</li></ul>'],
      ['Kam reikia kiekių žiniaraščio', '<p>Žiniaraštis – tai visų darbų sąrašas su vienetais ir kiekiais, bet be kainų. Jei visi rangovai kainą skaičiuoja pagal tą patį žiniaraštį, pasiūlymus galima sąžiningai palyginti. Rangovui jis tampa sąmatos pagrindu ir padeda susitarti dėl papildomų darbų: matyti, kas buvo sutarta iš pradžių.</p>']
    ],
    faq: [['Ar atimti langus ir duris dažant?', 'Medžiagoms – taip. Darbui daug rangovų mažų angų neatima, nes kraštų apdaila užima ne mažiau laiko. Pasirinkite vieną taisyklę ir parašykite ją sąmatoje.'],
      ['Ar užtenka PDF brėžinio?', 'Taip, jei jame yra bent vienas aiškus matmuo masteliui patikrinti. Dar geriau DWG failas arba brėžinys su surašytais matmenimis.'],
      ['Ką daryti, jei brėžinių nėra?', 'Išmatuokite patalpas lazeriniu matuokliu ir nubraižykite paprastą schemą su matmenimis ir aukščiu. Kiekiams to pakanka.']]
  }
};
