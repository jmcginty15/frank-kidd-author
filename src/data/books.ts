export interface BookLink {
  label: string;
  url: string;
  icon: "cart" | "headphones" | "apple" | "external";
}

export interface BookTheme {
  [cssVar: string]: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  genre: string;
  cover: string;
  blurb: string[];
  links: BookLink[];
  audiobookComingSoon?: boolean;
  audiobook?: {
    cover: string;
    links: BookLink[];
  };
  theme: BookTheme;
}

export const books: Book[] = [
  {
    id: "ouatia",
    slug: "once-upon-a-time-in-argentina",
    title: "Once Upon a Time in Argentina",
    tagline: "Seven Mercenaries, Illegal Chinese Fishing, An Ocean of Blood!!",
    genre: "Military Thriller / Neo-Western",
    cover: "/images/ouatia-cover.png",
    blurb: [
      "Every year, thousands of Chinese fishing vessels descend on Argentina's territorial waters to fish them dry causing billions of dollars of untold ecological and economic damage.",
      "Ryan McGowan, a disgraced Marine Raider, yearns for a second chance at adventure before fluorescent depression kills him.",
      "Enter Mike Hudson, a private military contractor with a murky past.",
      "Mike recruits Ryan and a team of similarly disgruntled operators for a maritime security detail in Argentina—policing illegal fishing with deadly force.",
      "Part military thriller, part hangout novel, part neo-western… OUATIA is an old school shoot 'em up.",
    ],
    links: [
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Once-Upon-Time-Argentina-Frank/dp/1966847033/ref=sr_1_2?crid=7DE69LNCC0RJ&dib=eyJ2IjoiMSJ9.EekfrziNgJtX2FR9g5CN6Avq2X9LQobgw0iPTUTkz1eCz-OMtIaPQUP0V575YnG8.09dQRBQR9b6Rl4T537tg2-KM44lQbNh3j7Sjl1DXtdc&dib_tag=se&keywords=once+upon+a+time+in+argentina+frank+kidd&nsdOptOutParam=true&qid=1776095896&sprefix=once++frank+kidd%2Caps%2C168&sr=8-2",
        icon: "cart",
      },
    ],
    audiobookComingSoon: true,
    theme: {
      "--color-bg": "#132c44",
      "--color-bg-alt": "#1a3a58",
      "--color-bg-card": "#1a3452",
      "--color-surface": "#0e2238",
      "--color-border": "#2a5070",
      "--color-text": "#eaf0f6",
      "--color-text-muted": "#a0bcd4",
      "--color-accent": "#cc2a2a",
      "--color-accent-hover": "#e03c3c",
      "--color-accent-dark": "#a82020",
      "--color-accent-2": "#d4a020",
      "--color-accent-2-muted": "#b08818",
      "--color-on-accent": "#ffffff",
    },
  },
  {
    id: "medicine-woman",
    slug: "medicine-woman",
    title: "Medicine Woman",
    tagline: "A One Man War in the Rockies... A Woman Worth Fighting For",
    genre: "Western / Frontier Fiction",
    cover: "/images/medicine-woman-cover.png",
    blurb: [
      "Levi Thurston: mountain man, wanderer, Indian fighter. He haunts the wide open places of a newly opened West. His only companions… a reluctant coydog and a Hawken rifle.",
      "When he is ambushed by Ute warriors, Levi takes shelter in a sacred burial ground. Convinced he has caught a curse, he must seek out a Blackfoot Medicine Woman, the young and beautiful Apaniaki, daughter of Chief Black Crow to help lift it.",
      "But what starts out as a simple enough quest devolves into a fight for his life and an unexpected love as Levi finds himself caught in the middle of warring tribes.",
    ],
    links: [
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Medicine-Woman-Frank-Kidd/dp/1966847017/ref=sr_1_1?crid=2FX31VXPRU118&dib=eyJ2IjoiMSJ9.HSN9YtQ3mcCIv661MOTfVQ.8YpVv42CAK2Tp6S6otjk4TnNfCcVLeFGwWJAzZbk61M&dib_tag=se&keywords=medicine+woman+frank+kidd&qid=1776095808&sprefix=medicine+woman+frank+%2Caps%2C198&sr=8-1",
        icon: "cart",
      },
      {
        label: "Listen on Audible",
        url: "https://www.audible.com/pd/B0GWNJW1D7/?source_code=AUDFPWS0223189MWU-BK-ACX0-505188&ref=acx_bty_BK_ACX0_505188_pd_us",
        icon: "headphones",
      },
    ],
    audiobook: {
      cover: "/images/medicine-woman-audiobook-cover.png",
      links: [
        {
          label: "Listen on Audible",
          url: "https://www.audible.com/pd/B0GWNJW1D7/?source_code=AUDFPWS0223189MWU-BK-ACX0-505188&ref=acx_bty_BK_ACX0_505188_pd_us",
          icon: "headphones",
        },
        {
          label: "Listen on Apple Books",
          url: "https://books.apple.com/us/audiobook/medicine-woman-unabridged/id1892430030",
          icon: "apple",
        },
      ],
    },
    theme: {
      "--color-bg": "#38190c",
      "--color-bg-alt": "#562914",
      "--color-bg-card": "#4a2410",
      "--color-surface": "#2e1408",
      "--color-border": "#6a4028",
      "--color-text": "#f5efe6",
      "--color-text-muted": "#d0b498",
      "--color-accent": "#e8c040",
      "--color-accent-hover": "#f0d058",
      "--color-accent-dark": "#c8a030",
      "--color-accent-2": "#d4a870",
      "--color-accent-2-muted": "#b08a50",
      "--color-on-accent": "#2a1208",
    },
  },
];

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}
