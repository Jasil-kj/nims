export interface ReunionExperience {
  number: string;
  title: string;
  description: string;
}

export interface EventConfig {
  batch: string;
  title: string;
  subtitle: string;
  eventName: string;
  date: string;
  dateProminent: {
    month: string;
    day: string;
  };
  time: string;
  venue: string;
  location: string;
  venueNote: string;
  media: {
    videoPath: string;
    mobileVideoPath: string;
    posterPath: string;
  };
  hero: {
    quoteLine1: string;
    quoteLine2: string;
  };
  invitation: {
    heading: string;
    paragraphs: string[];
  };
  experiences: ReunionExperience[];
  closing: {
    headline1: string;
    headline2: string;
    message: string;
    footerTagline: string;
    footerMeta: string;
  };
}

export const EVENT_CONFIG: EventConfig = {
  batch: "NIMS 2010 BATCH",
  title: "THE REUNION",
  subtitle: "SCHOOL FRIENDS REUNION",
  eventName: "NIMS 2010 Batch Reunion",
  date: "January 9th",
  dateProminent: {
    month: "JANUARY",
    day: "09",
  },
  time: "TBA",
  venue: "TBA",
  location: "Dubai, United Arab Emirates",
  venueNote: "Time and venue details to be announced.",
  media: {
    videoPath: "/media/reunion-film.mp4",
    mobileVideoPath: "/media/reunion-film-mobile.mp4",
    posterPath: "/media/reunion-poster.jpg",
  },
  hero: {
    quoteLine1: "Some memories never fade.",
    quoteLine2: "Some friendships never end.",
  },
  invitation: {
    heading: "LET'S MEET AGAIN.",
    paragraphs: [
      "Years have passed, memories have stayed, and friendships remain timeless.",
      "It's time to come together once again, revisit the moments that made us who we are, share laughter, create new memories and celebrate the bond that started at NIMS.",
      "We warmly invite our NIMS 2010 Batch friends to be part of this unforgettable reunion.",
    ],
  },
  experiences: [
    {
      number: "01",
      title: "RECONNECT",
      description: "Meet old friends and reconnect after years.",
    },
    {
      number: "02",
      title: "REMINISCE",
      description: "Relive unforgettable school memories.",
    },
    {
      number: "03",
      title: "CELEBRATE",
      description: "Enjoy food, entertainment and exciting moments.",
    },
    {
      number: "04",
      title: "CREATE MEMORIES",
      description: "Make new memories together.",
    },
  ],
  closing: {
    headline1: "ONE REUNION.",
    headline2: "COUNTLESS MEMORIES.",
    message: "WE LOOK FORWARD TO SEEING YOU!",
    footerTagline: "A reunion to remember.",
    footerMeta: "DUBAI · JANUARY 9TH",
  },
};

