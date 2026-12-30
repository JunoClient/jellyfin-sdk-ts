export interface CountryInfo {
  Name?: string;
  DisplayName?: string;
  TwoLetterISORegionName?: string;
  ThreeLetterISORegionName?: string;
}

export interface CultureDto {
  Name?: string;
  DisplayName?: string;
  TwoLetterISOLanguageName?: string;
  ThreeLetterISOLanguageName?: string | null;
  ThreeLetterISOLanguageNames?: string[];
}

export interface LocalizationOption {
  Name?: string;
  Value?: string | null;
}

export interface ParentalRating {
  Name?: string;
  Value?: number;
  RatingScore?: ParentalRatingScore;
}

export interface ParentalRatingScore {
  score: number;
  subScore?: number;
}
