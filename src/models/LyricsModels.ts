export interface LyricDto {
  Metadata?: LyricMetadata;
  Lyrics?: LyricLine[];
}

export interface LyricLine {
  Text?: string;
  Start?: number | null;
  Cues?: LyricLineCue[] | null;
}

export interface LyricLineCue {
  Position?: number;
  EndPosition?: number;
  Start?: number;
  End?: number | null;
}

export interface LyricMetadata {
  Artist?: string | null;
  Album?: string | null;
  Title?: string | null;
  Author?: string | null;
  Length?: number | null;
  By?: string | null;
  Offset?: number | null;
  Creator?: string | null;
  Version?: string | null;
  IsSynced?: boolean | null;
}

export interface RemoteLyricInfoDto {
  Id: string;
  ProviderName: string;
  Lyrics: LyricDto;
}
