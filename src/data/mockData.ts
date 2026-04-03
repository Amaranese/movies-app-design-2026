import type { Season, SeriesInfo, PricingPlan, PricingFeature } from '../types';

export const seriesInfo: SeriesInfo = {
  title: "Stranger Things",
  releaseYear: 2022,
  languages: ["English", "Hindi", "Tamil", "Telugu", "Kannada"],
  ratings: [
    { source: "IMDb", value: 4.5, maxValue: 5 },
    { source: "Streamvibe", value: 4, maxValue: 5 }
  ],
  genres: ["Sci-Fi TV", "Teen TV Shows", "US TV Shows"],
  director: {
    name: "The Duffer Brothers",
    from: "USA",
    avatar: "/images/person-1.png"
  },
  music: {
    name: "Kyle Dixon",
    from: "USA", 
    avatar: "/images/person-2.png"
  }
};

export const seasonsData: Season[] = [
  {
    id: "season-1",
    number: "01",
    title: "Season 01",
    episodeCount: 9,
    isExpanded: false,
    episodes: [
      {
        id: "ep-2-1",
        number: "01",
        title: "Chapter One : The Vanishing of Will Byers",
        description: "On his way from a friend's house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.",
        duration: "49 min",
        thumbnail: "/images/session-1.png"
      },
      {
        id: "ep-2-2", 
        number: "02",
        title: "Chapter Two: The Weirdo on Maple Street",
        description: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
        duration: "56 min",
        thumbnail: "/images/session-2.png"
      },
      {
        id: "ep-2-3",
        number: "03", 
        title: "Chapter Three: Holly, Jolly",
        description: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
        duration: "52 min",
        thumbnail: "/images/session-3.png"
      },
      {
        id: "ep-2-4",
        number: "04",
        title: "Chapter Four: The Body", 
        description: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover.",
        duration: "51 min",
        thumbnail: "/images/session-4.png"
      },
      {
        id: "ep-2-5",
        number: "05",
        title: "Chapter Five: The Flea and the Acrobat",
        description: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
        duration: "53 min", 
        thumbnail: "/images/session-5.png"
      }
    ]
  },
  {
    id: "season-2", 
    number: "02",
    title: "Season 02",
    episodeCount: 5,
    isExpanded: false,
    episodes: [
      {
        id: "ep-2-1",
        number: "01",
        title: "Chapter One : The Vanishing of Will Byers",
        description: "On his way from a friend's house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.",
        duration: "49 min",
        thumbnail: "/images/session-1.png"
      },
      {
        id: "ep-2-2", 
        number: "02",
        title: "Chapter Two: The Weirdo on Maple Street",
        description: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
        duration: "56 min",
        thumbnail: "/images/session-2.png"
      },
      {
        id: "ep-2-3",
        number: "03", 
        title: "Chapter Three: Holly, Jolly",
        description: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
        duration: "52 min",
        thumbnail: "/images/session-3.png"
      },
      {
        id: "ep-2-4",
        number: "04",
        title: "Chapter Four: The Body", 
        description: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover.",
        duration: "51 min",
        thumbnail: "/images/session-4.png"
      },
      {
        id: "ep-2-5",
        number: "05",
        title: "Chapter Five: The Flea and the Acrobat",
        description: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
        duration: "53 min", 
        thumbnail: "/images/session-5.png"
      }
    ]
  },
  {
    id: "season-3",
    number: "03", 
    title: "Season 03",
    episodeCount: 7,
    isExpanded: false,
    episodes: [
      {
        id: "ep-2-1",
        number: "01",
        title: "Chapter One : The Vanishing of Will Byers",
        description: "On his way from a friend's house, young Will sees something terrifying. Nearby, a sinister secret lurks in the depths of a government lab.",
        duration: "49 min",
        thumbnail: "/images/session-1.png"
      },
      {
        id: "ep-2-2", 
        number: "02",
        title: "Chapter Two: The Weirdo on Maple Street",
        description: "Lucas, Mike and Dustin try to talk to the girl they found in the woods. Hopper questions an anxious Joyce about an unsettling phone call.",
        duration: "56 min",
        thumbnail: "/images/session-2.png"
      },
      {
        id: "ep-2-3",
        number: "03", 
        title: "Chapter Three: Holly, Jolly",
        description: "An increasingly concerned Nancy looks for Barb and finds out what Jonathan's been up to. Joyce is convinced Will is trying to talk to her.",
        duration: "52 min",
        thumbnail: "/images/session-3.png"
      },
      {
        id: "ep-2-4",
        number: "04",
        title: "Chapter Four: The Body", 
        description: "Refusing to believe Will is dead, Joyce tries to connect with her son. The boys give Eleven a makeover.",
        duration: "51 min",
        thumbnail: "/images/session-4.png"
      },
      {
        id: "ep-2-5",
        number: "05",
        title: "Chapter Five: The Flea and the Acrobat",
        description: "Hopper breaks into the lab while Nancy and Jonathan confront the force that took Will. The boys ask Mr. Clarke how to travel to another dimension.",
        duration: "53 min", 
        thumbnail: "/images/session-5.png"
      }
    ]
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: "basic",
    name: "Basic",
    price: "$9.99/Month",
    features: {
      content: "Access to a wide selection of movies and shows, including some new releases.",
      devices: "Watch on one device simultaneously",
      freeTrial: "7 Days",
      cancelAnytime: "Yes",
      hdr: "No",
      dolbyAtmos: "No",
      adFree: "No",
      offlineViewing: "No",
      familySharing: "No"
    }
  },
  {
    id: "standard",
    name: "Standard",
    price: "$12.99/Month",
    isPopular: true,
    features: {
      content: "Access to a wider selection of movies and shows, including most new releases and exclusive content",
      devices: "Watch on Two device simultaneously",
      freeTrial: "7 Days",
      cancelAnytime: "Yes",
      hdr: "Yes",
      dolbyAtmos: "Yes",
      adFree: "Yes",
      offlineViewing: "Yes, for select titles.",
      familySharing: "Yes, up to 5 family members."
    }
  },
  {
    id: "premium",
    name: "Premium",
    price: "$14.99/Month",
    features: {
      content: "Access to a widest selection of movies and shows, including all new releases and Offline Viewing",
      devices: "Watch on Four device simultaneously",
      freeTrial: "7 Days",
      cancelAnytime: "Yes",
      hdr: "Yes",
      dolbyAtmos: "Yes",
      adFree: "Yes",
      offlineViewing: "Yes, for all titles.",
      familySharing: "Yes, up to 6 family members."
    }
  }
];

export const pricingFeatures: PricingFeature[] = [
  {
    name: "Price",
    basic: "$9.99/Month",
    standard: "$12.99/Month",
    premium: "$14.99/Month"
  },
  {
    name: "Content",
    basic: "Access to a wide selection of movies and shows, including some new releases.",
    standard: "Access to a wider selection of movies and shows, including most new releases and exclusive content",
    premium: "Access to a widest selection of movies and shows, including all new releases and Offline Viewing"
  },
  {
    name: "Devices",
    basic: "Watch on one device simultaneously",
    standard: "Watch on Two device simultaneously", 
    premium: "Watch on Four device simultaneously"
  },
  {
    name: "Free Trial",
    basic: "7 Days",
    standard: "7 Days",
    premium: "7 Days"
  },
  {
    name: "Cancel Anytime",
    basic: "Yes",
    standard: "Yes",
    premium: "Yes"
  },
  {
    name: "HDR",
    basic: "No",
    standard: "Yes",
    premium: "Yes"
  },
  {
    name: "Dolby Atmos",
    basic: "No",
    standard: "Yes",
    premium: "Yes"
  },
  {
    name: "Ad - Free",
    basic: "No",
    standard: "Yes",
    premium: "Yes"
  },
  {
    name: "Offline Viewing",
    basic: "No",
    standard: "Yes, for select titles.",
    premium: "Yes, for all titles."
  },
  {
    name: "Family Sharing",
    basic: "No",
    standard: "Yes, up to 5 family members.",
    premium: "Yes, up to 6 family members."
  }
];
