import type { ItemsResponse } from "./Shared";

export interface MediaSegmentDto {
  Id: string;
  ItemId: string;
  Type: MediaSegmentType;
  StartTicks: number;
  EndTicks: number;
}

export type MediaSegmentDtoQueryResult = ItemsResponse<MediaSegmentDto>;

export type MediaSegmentType =
  "Unknown" | "Commercial" | "Preview" | "Recap" | "Outro" | "Intro";
