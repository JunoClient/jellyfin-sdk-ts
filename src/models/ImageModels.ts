import type { EnumValue } from "./Shared";

export const ImageType = {
  Primary: "Primary",
  Art: "Art",
  Backdrop: "Backdrop",
  Banner: "Banner",
  Logo: "Logo",
  Thumb: "Thumb",
  Disc: "Disc",
  Box: "Box",
  Screenshot: "Screenshot",
  Menu: "Menu",
  Chapter: "Chapter",
  BoxRear: "BoxRear",
  Profile: "Profile",
} as const;

export type ImageType = EnumValue<typeof ImageType>;

export const ImageFormat = {
  Bmp: "Bmp",
  Gif: "Gif",
  Jpg: "Jpg",
  Png: "Png",
  Webp: "Webp",
  Svg: "Svg",
} as const;

export type ImageFormat = EnumValue<typeof ImageFormat>;

export interface ImageRequestParameters {
  maxWidth?: number;
  maxHeight?: number;
  width?: number;
  height?: number;
  quality?: number;
  fillWidth?: number;
  fillHeight?: number;
  tag?: string;
  format?: ImageFormat;
  percentPlayed?: number;
  unplayedCount?: number;
  blur?: number;
  backgroundColor?: string;
  foregroundLayer?: string;
  imageIndex?: number;
}

export interface GetUserImageParameters {
  tag?: string;
  format?: ImageFormat;
}

export interface ImageInfo {
  ImageType?: ImageType;
  ImageIndex?: number | null;
  ImageTag?: string | null;
  Path?: string | null;
  BlurHash?: string | null;
  Height?: number | null;
  Width?: number | null;
  Size?: number;
}

export type ImageBlurHashes = Partial<
  Record<ImageType, Record<string, string | null>>
>;
