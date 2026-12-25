export interface DefaultDirectoryBrowserInfoDto {
  Path?: string | null;
}

export interface FileSystemEntryInfo {
  Name?: string;
  Path?: string;
  Type?: FileSystemEntryType;
}

export interface ValidatePathDto {
  ValidateWritable?: boolean;
  Path?: string | null;
  IsFile?: boolean | null;
}

export type FileSystemEntryType =
  "File" | "Directory" | "NetworkComputer" | "NetworkShare";
