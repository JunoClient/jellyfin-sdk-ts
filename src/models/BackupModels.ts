export interface BackupManifestDto {
  ServerVersion: string;
  BackupEngineVersion: string;
  DateCreated: string;
  Path: string;
  Options: BackupOptionsDto;
}

export interface BackupOptionsDto {
  Metadata?: boolean;
  Trickplay?: boolean;
  Subtitles?: boolean;
  Database?: boolean;
}

export interface BackupRestoreRequestDto {
  ArchiveFileName: string;
}
