export interface ImageFile {
  file: File;
  previewUrl: string;
  base64: string; // Pure base64 string without data prefix
  mimeType: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}