export interface FontFile {
  Name?: string | null;
  Size?: number;
  DateCreated?: string;
  DateModified?: string;
}

export interface RemoteSubtitleInfo {
  ThreeLetterISOLanguageName?: string | null;
  Id?: string | null;
  ProviderName?: string | null;
  Name?: string | null;
  Format?: string | null;
  Author?: string | null;
  Comment?: string | null;
  DateCreated?: string | null;
  CommunityRating?: number | null;
  FrameRate?: number | null;
  DownloadCount?: number | null;
  IsHashMatch?: boolean | null;
  AiTranslated?: boolean | null;
  MachineTranslated?: boolean | null;
  Forced?: boolean | null;
  HearingImpaired?: boolean | null;
}

export interface UploadSubtitleDto {
  Language: string;
  Format: string;
  IsForced: boolean;
  IsHearingImpaired: boolean;
  Data: string;
}
