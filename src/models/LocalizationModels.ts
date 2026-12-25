export interface CountryInfo {
  Name?: string | null;
  DisplayName?: string | null;
  TwoLetterISORegionName?: string | null;
  ThreeLetterISORegionName?: string | null;
}

export interface CultureDto {
  Name?: string;
  DisplayName?: string;
  TwoLetterISOLanguageName?: string;
  ThreeLetterISOLanguageName?: string | null;
  ThreeLetterISOLanguageNames?: string[];
}

export interface LocalizationOption {
  Name?: string | null;
  Value?: string | null;
}

export interface ParentalRating {
  Name?: string;
  Value?: number | null;
  RatingScore?: ParentalRatingScore | null;
}

export interface ParentalRatingScore {
  score?: number;
  subScore?: number | null;
}
