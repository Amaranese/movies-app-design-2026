export interface Episode {
  id: string;
  number: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
}

export interface Season {
  id: string;
  number: string;
  title: string;
  episodeCount: number;
  episodes: Episode[];
  isExpanded: boolean;
}

export interface Rating {
  source: string;
  value: number;
  maxValue: number;
}

export interface SeriesInfo {
  title: string;
  releaseYear: number;
  languages: string[];
  ratings: Rating[];
  genres: string[];
  director: {
    name: string;
    from: string;
    avatar: string;
  };
  music: {
    name: string;
    from: string;
    avatar: string;
  };
}

export interface PricingFeature {
  name: string;
  basic: string | boolean;
  standard: string | boolean;
  premium: string | boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  isPopular?: boolean;
  features: {
    [key: string]: string | boolean;
  };
}
