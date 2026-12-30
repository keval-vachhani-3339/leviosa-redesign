/**
 * Press coverage, exactly as listed on leviosa.is ("Media and publications"), with links to the original articles.
 * Headlines and excerpts stay in the language they were published in (`lang`); only the UI around them is translated.
 * `year` is set only where the article URL or text states it; nothing is guessed.
 */
export type PressItem = {
  publisher: string;
  title: string;
  excerpt: string;
  url: string;
  /** Language of the article (and its excerpt). */
  lang: "is" | "en";
  /** Only when the card title is in a different language than the article. */
  titleLang?: "is" | "en";
  kind: "news" | "opinion" | "video";
  year?: number;
  /** Photo used for this article on leviosa.is (public/press), with its pixel size. */
  image?: { src: string; width: number; height: number };
};

export const press: readonly PressItem[] = [
  {
    publisher: "Viðskiptablaðið",
    title: "Leviosa lýkur 142 milljóna fjármögnun",
    excerpt:
      "Heilbrigðistæknifyrirtækið Leviosa ehf. hefur lokið fjármögnun upp á 142 milljónir króna. Þátttakendur voru núverandi hluthafar ásamt rúmlega 60 heilbrigðisstarfsfólki.",
    url: "https://vb.is/frettir/leviosa-lykur-142-milljona-fjarmognun/",
    image: { src: "/press/vb-funding.webp", width: 384, height: 221 },
    lang: "is",
    kind: "news",
  },
  {
    publisher: "Northstack",
    title: "Leviosa raises 1m pre-seed",
    excerpt:
      "Icelandic healthtech startup Leviosa just closed a $1M pre-seed funding round, adding over 60 healthcare professionals, the majority of whom are practicing physicians.",
    url: "https://www.northstack.is/leviosa-raises-1m-pre-seed-from/",
    image: { src: "/press/northstack-pre-seed.webp", width: 384, height: 256 },
    lang: "en",
    kind: "news",
  },
  {
    publisher: "EU-Startups",
    title: "10 incredible Icelandic startups to watch in 2023",
    excerpt: "Leviosa: this healthtech startup aims to simplify the workload of healthcare professionals.",
    url: "https://www.eu-startups.com/2023/02/10-incredible-icelandic-startups-to-watch-in-2023/",
    image: { src: "/press/eu-startups-2023.webp", width: 384, height: 227 },
    lang: "en",
    kind: "news",
    year: 2023,
  },
  {
    publisher: "Vísir",
    title: "70% af tíma heilbrigðisstarfsfólks er við tölvuna?",
    excerpt:
      "Heilbrigðisstarfsfólk ver allt að 70% af sínum tíma í vinnunni fyrir framan tölvuskjá, sem þýðir að ekki gefst mikill tími til að ræða við sjúklinginn sjálfan.",
    url: "https://www.visir.is/g/20242532744d/um-70-af-tima-heilbrigdisstarfsfolks-er-vid-tolvuna",
    lang: "is",
    kind: "news",
    year: 2024,
  },
  {
    publisher: "Viðskiptaráð",
    title: "Viðtal við Matthías á Viðskiptaþingi 2024",
    excerpt: "Viðtal við Matthías sem var sýnt á Viðskiptaþingi 2024.",
    url: "https://www.youtube.com/watch?v=XQQ0BRMXgGU",
    lang: "is",
    kind: "video",
    year: 2024,
  },
  {
    publisher: "Læknablaðið",
    // leviosa.is titles this card in English ("400 healthcare workeres"); kept, typo fixed.
    title: "400 healthcare workers",
    titleLang: "en",
    excerpt:
      "Mörg dæmi eru um að sjúklingar bíði skaða vegna úr sér gengins sjúkraskrárkerfis, segir Davíð Þórisson, bráðalæknir og einn stofnenda Leviosa.",
    url: "https://www.laeknabladid.is/tolublod/2022/09/nr/8108",
    lang: "is",
    kind: "news",
    year: 2022,
  },
  {
    publisher: "Vísir",
    title: "Læknaskortur – nútímatækni eða fleiri hendur?",
    excerpt:
      "Rannsókn meðal 247 heilbrigðisstarfsmanna sýndi að þeir verja allt að 70% af vinnutíma sínum fyrir framan tölvuskjái.",
    url: "https://www.visir.is/g/20222344776d/laekna-skortur-nu-tima-taekni-eda-fleiri-hendur-",
    lang: "is",
    kind: "opinion",
    year: 2022,
  },
  {
    publisher: "Viðskiptablaðið",
    title: "Steypulaus tækni",
    excerpt:
      "Árið 2013 kom ég heim úr sérnámi … en raunveruleikinn var sá að ég sat mestalla vaktina á bak við tölvuskjá að skrifa nótur í hægvirku sjúkraskrárkerfi.",
    url: "https://vb.is/skodun/steypulaus-taekni-/",
    lang: "is",
    kind: "opinion",
  },
];
