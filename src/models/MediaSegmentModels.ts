import type { EnumValue, ItemsResponse } from "./Shared";

export interface MediaSegmentDto {
  Id: string;
  ItemId: string;
  Type: MediaSegmentType;
  StartTicks: number;
  EndTicks: number;
}

export type MediaSegmentDtoQueryResult = ItemsResponse<MediaSegmentDto>;

export const MediaSegmentType = {
  Unknown: "Unknown",
  Commercial: "Commercial",
  Preview: "Preview",
  Recap: "Recap",
  Outro: "Outro",
  Intro: "Intro",
} as const;

export type MediaSegmentType = EnumValue<typeof MediaSegmentType>;
