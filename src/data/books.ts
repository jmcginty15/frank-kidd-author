export interface BookLink {
  label: string;
  url: string;
  icon: "cart" | "headphones" | "apple" | "audible" | "amazon" | "external";
}

export interface BookTheme {
  [cssVar: string]: string;
}

export interface Book {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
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
    description:
      "Part military thriller, part hangout novel, part neo-western — OUATIA follows a disgraced Marine Raider recruited for a maritime security detail in Argentina, policing illegal fishing with deadly force.",
    genre: "Military Thriller / Neo-Western",
    cover: "/images/ouatia-cover.webp",
    blurb: [
      "Every year, thousands of Chinese fishing vessels descend on Argentina's territorial waters to fish them dry causing billions of dollars of untold ecological and economic damage.",
      "Ryan McGowan, a disgraced Marine Raider, yearns for a second chance at adventure before fluorescent depression kills him.",
      "Enter Mike Hudson, a private military contractor with a murky past.",
      "Mike recruits Ryan and a team of similarly disgruntled operators for a maritime security detail in Argentina—policing illegal fishing with deadly force.",
      "Part military thriller, part hangout novel, part neo-western… OUATIA is an old school shoot 'em up.",
    ],
    links: [
      {
        label: "Read Now",
        url: "https://payhip.com/b/sVMHl",
        icon: "cart",
      },
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Once-Upon-Time-Argentina-Frank/dp/1966847033",
        icon: "amazon",
      },
      {
        label: "Listen Now",
        url: "https://payhip.com/b/shAOo",
        icon: "headphones",
      },
    ],
    audiobook: {
      cover: "/images/ouatia-audiobook-cover.webp",
      links: [
        {
          label: "Listen Now",
          url: "https://payhip.com/b/shAOo",
          icon: "headphones",
        },
        {
          label: "Listen on Audible",
          url: "https://www.audible.com/pd/B0H72LXCDR/?source_code=AUDFPWS0223189MWU-BK-ACX0-518413&ref=acx_bty_BK_ACX0_518413_pd_us",
          icon: "audible",
        },
        {
          label: "Listen on Apple Books",
          url: "https://books.apple.com/us/audiobook/once-upon-a-time-in-argentina-unabridged/id6786331733",
          icon: "apple",
        },
      ],
    },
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
    description:
      "Mountain man Levi Thurston must seek out a Blackfoot Medicine Woman to lift a curse, only to find himself caught in the middle of warring tribes — and an unexpected love.",
    genre: "Western / Frontier Fiction",
    cover: "/images/medicine-woman-cover.webp",
    blurb: [
      "Levi Thurston: mountain man, wanderer, Indian fighter. He haunts the wide open places of a newly opened West. His only companions… a reluctant coydog and a Hawken rifle.",
      "When he is ambushed by Ute warriors, Levi takes shelter in a sacred burial ground. Convinced he has caught a curse, he must seek out a Blackfoot Medicine Woman, the young and beautiful Apaniaki, daughter of Chief Black Crow to help lift it.",
      "But what starts out as a simple enough quest devolves into a fight for his life and an unexpected love as Levi finds himself caught in the middle of warring tribes.",
    ],
    links: [
      {
        label: "Read Now",
        url: "https://payhip.com/b/4nxO5",
        icon: "cart",
      },
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Medicine-Woman-Frank-Kidd/dp/1966847017",
        icon: "amazon",
      },
      {
        label: "Listen Now",
        url: "https://www.audible.com/pd/B0GWNJW1D7/?source_code=AUDFPWS0223189MWU-BK-ACX0-505188&ref=acx_bty_BK_ACX0_505188_pd_us",
        icon: "headphones",
      },
    ],
    audiobook: {
      cover: "/images/medicine-woman-audiobook-cover.webp",
      links: [
        {
          label: "Listen on Audible",
          url: "https://www.audible.com/pd/B0GWNJW1D7/?source_code=AUDFPWS0223189MWU-BK-ACX0-505188&ref=acx_bty_BK_ACX0_505188_pd_us",
          icon: "audible",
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
