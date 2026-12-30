export interface FontFile {
  Name?: string;
  Size: number;
  DateCreated: string;
  DateModified: string;
}

export interface RemoteSubtitleInfo {
  ThreeLetterISOLanguageName?: string;
  Id?: string | null;
  ProviderName?: string;
  Name?: string | null;
  Format?: string;
  Author?: string | null;
  Comment?: string;
  DateCreated?: string | null;
  CommunityRating?: number;
  FrameRate?: number | null;
  DownloadCount?: number;
  IsHashMatch?: boolean | null;
  AiTranslated?: boolean;
  MachineTranslated?: boolean | null;
  Forced?: boolean;
  HearingImpaired?: boolean | null;
}

export interface UploadSubtitleDto {
  Language: string;
  Format: string;
  IsForced: boolean;
  IsHearingImpaired: boolean;
  Data: string;
}
