export interface LyricDto {
  Metadata: LyricMetadata;
  Lyrics: LyricLine[];
}

export interface LyricLine {
  Text?: string;
  Start?: number;
  Cues?: LyricLineCue[];
}

export interface LyricLineCue {
  Position: number;
  EndPosition: number;
  Start: number;
  End?: number;
}

export interface LyricMetadata {
  Artist?: string;
  Album?: string;
  Title?: string;
  Author?: string;
  Length?: number;
  By?: string;
  Offset?: number;
  Creator?: string;
  Version?: string;
  IsSynced?: boolean;
}

export interface RemoteLyricInfoDto {
  Id: string;
  ProviderName: string;
  Lyrics: LyricDto;
}
