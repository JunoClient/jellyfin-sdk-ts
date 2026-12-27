export interface MediaSegmentDto {
  Id?: string;
  ItemId?: string;
  Type?: MediaSegmentType;
  StartTicks?: number;
  EndTicks?: number;
}

export interface MediaSegmentDtoQueryResult {
  Items?: MediaSegmentDto[];
  TotalRecordCount?: number;
  StartIndex?: number;
}

export type MediaSegmentType =
  "Unknown" | "Commercial" | "Preview" | "Recap" | "Outro" | "Intro";
