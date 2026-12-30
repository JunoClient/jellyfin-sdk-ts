export type ImageType =
  | "Primary"
  | "Art"
  | "Backdrop"
  | "Banner"
  | "Logo"
  | "Thumb"
  | "Disc"
  | "Box"
  | "Screenshot"
  | "Menu"
  | "Chapter"
  | "BoxRear"
  | "Profile";

export type ImageFormat = "Bmp" | "Gif" | "Jpg" | "Png" | "Webp" | "Svg";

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
