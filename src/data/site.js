export const CONTACT = {
  email: 'dinamicanured@gmail.com',
  phone: '+385 98 440 460',
  phoneHref: 'tel:+38598440460',
  whatsappHref: 'https://wa.me/38598440460',
  phonePerson: 'Anđelka',
  street: 'Ulica Celestina Medovića 26',
  city: 'Zagreb, Hrvatska',
}

// Photos from our office, resized into public/images
export const PHOTOS = {
  team: { src: '/images/ured-tim.jpg', alt: 'Kolegica radi za stolom u uredu Dinamičan Ureda' },
}

export const SERVICES = [
  {
    id: 'knjigovodstvo',
    number: '01',
    icon: 'ledger',
    title: 'Knjigovodstvo i računovodstvo',
    short: 'Knjigovodstvo',
    tagline: 'Precizna financijska evidencija, uvijek i na vrijeme.',
    description:
      'Vođenje poslovnih knjiga, PDV prijave, obračun plaća i godišnji financijski izvještaji, prema važećim propisima.',
    image: '/images/ured-knjigovodstvo.jpg',
    imageAlt: 'Kolega radi na knjigovodstvu za stolom u našem uredu',
    imagePosition: '50% 55%',
    paragraphs: [
      'Profesionalno računovodstvo je temelj svakog uspješnog poslovanja. Nudimo sveobuhvatne računovodstvene usluge koje vam osiguravaju jasan uvid u financijsko stanje tvrtke, bez stresa oko rokova, propisa i zakonskih obveza.',
      'Koristimo moderne računovodstvene alate koji jamče točnost i transparentnost na svakom koraku. Bez obzira radi li se o malom obrtu ili rastućoj tvrtki, prilagođavamo se vašim potrebama.',
    ],
    included: [
      'Vođenje poslovnih knjiga (temeljnica, dnevnik, glavna knjiga)',
      'Obračun i podnošenje PDV prijava',
      'Godišnji financijski izvještaji i bilance',
      'Obračun plaća i administrativni poslovi',
      'Porezno planiranje i savjetovanje',
      'Komunikacija s poreznom upravom i FINOM',
    ],
  },
  {
    id: 'savjetovanje',
    number: '02',
    icon: 'compass',
    title: 'Poslovno savjetovanje',
    short: 'Savjetovanje',
    tagline: 'Strateška perspektiva za bolji poslovni razvoj.',
    description:
      'Financijsko planiranje, analiza poslovanja i strateški savjeti koji vam pomažu donijeti prave odluke.',
    image: '/images/ured-savjetovanje.jpg',
    imageAlt: 'Sastanak s klijentom u našem uredu',
    imagePosition: '50% 60%',
    paragraphs: [
      'Svaka tvrtka prolazi kroz izazove, od optimizacije troškova do planiranja rasta. Naše savjetovanje temelji se na konkretnim podacima, stvarnim brojkama i iskustvu rada s poduzećima različitih veličina.',
      'Ne dajemo generičke odgovore. Analiziramo vašu situaciju, prepoznajemo prilike i rizike te predlažemo konkretne mjere. Sa svakog sastanka odlazite s jasnim planom.',
    ],
    included: [
      'Analiza financijskog stanja i profitabilnosti',
      'Planiranje poslovnog rasta i strategije razvoja',
      'Optimizacija operativnih i administrativnih troškova',
      'Financijsko modeliranje i projekcije',
      'Procjena vrijednosti tvrtke',
      'Mentorstvo za poduzetnike početnike',
    ],
  },
  {
    id: 'osnivanje',
    number: '03',
    icon: 'briefcase',
    title: 'Osnivanje firme i administracija',
    short: 'Osnivanje firme',
    tagline: 'Od ideje do registrirane tvrtke, mi vas vodimo.',
    description:
      'Kompletna pomoć pri registraciji obrta ili tvrtke, priprema dokumentacije, osnivački akti i administracija.',
    image: '/images/ured-osnivanje.jpg',
    imageAlt: 'Prostor za sastanke u našem uredu',
    imagePosition: '50% 55%',
    paragraphs: [
      'Pokretanje vlastitog posla je uzbudljivo, ali administracija zna obeshrabriti. Preuzimamo sve birokratske korake, od odabira pravnog oblika do prve prijave u porezni sustav, kako biste brže krenuli.',
      'Savjetujemo vas koji oblik poslovanja odgovara vašoj djelatnosti, a zatim provodimo cijeli proces brzo i bez komplikacija.',
    ],
    included: [
      'Savjetovanje o odabiru pravnog oblika (obrt, j.d.o.o., d.o.o.)',
      'Priprema i ovjera osnivačkih akata',
      'Registracija u sudski ili obrtni registar',
      'Prijava u sustav PDV-a i poreznu upravu',
      'Izrada pečata i otvaranje poslovnog računa',
      'Ažuriranje registarskih podataka pri promjenama',
    ],
  },
  {
    id: 'it-usluge',
    number: '04',
    icon: 'code',
    title: 'IT usluge',
    short: 'IT usluge',
    tagline: 'Web stranice, aplikacije i softver po mjeri.',
    description:
      'Izrada web stranica, mobilnih aplikacija i softverskih rješenja koja olakšavaju i ubrzavaju vaše poslovanje.',
    image: '/images/ured-it.jpg',
    imageAlt: 'Monitor u našem uredu s otvorenom web stranicom Dinamičan Ureda',
    imagePosition: '70% 60%',
    paragraphs: [
      'Dobra web stranica ili aplikacija danas je jednako važna kao uredno vođene knjige. Izrađujemo moderne web stranice, mobilne aplikacije i programska rješenja prilagođena vašem poslovanju, od prve ideje do objave.',
      'Budući da poznajemo i financijsku stranu vašeg posla, razumijemo što vam stvarno treba. Rješenja radimo jednostavna za korištenje, brza i spremna za rast, a nakon objave ostajemo uz vas za održavanje i nadogradnje.',
    ],
    included: [
      'Izrada web stranica i web trgovina',
      'Mobilne aplikacije za iOS i Android',
      'Web aplikacije i softver po mjeri',
      'Povezivanje sustava i automatizacija poslovnih procesa',
      'Redizajn i ubrzavanje postojećih stranica',
      'Održavanje, nadogradnje i tehnička podrška',
    ],
  },
]
