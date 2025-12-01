export interface FlowResponse {
  /**
   * Response status (e.g., "success", "error")
   */
  status?: string;

  /**
   * Response message from the server
   */
  message?: string;

  /**
   * Flow execution result content
   */
  content?: FlowContent;

  /**
   * Allow unknown extra fields for forward compatibility
   */
  [key: string]: unknown;
}

export interface FlowContent {
  /** Unique document ID */
  documentId?: string;

  /** Flow execution time in seconds */
  flowingTime?: number;

  /** Path to the result file */
  resultPath?: string;

  /** Original uploaded filename */
  uploadFilename?: string;

  /** File path on the server */
  filePath?: string;

  /** Thumbnail image path */
  thumbnailPath?: string;

  /** YouTube-related information (if input was a YouTube URL) */
  youtubeInfo?: YoutubeInfo;

  /** Flow output data */
  output?: Output;

  /**
   * Allow unknown extra fields for forward compatibility
   */
  [key: string]: unknown;
}

export interface YoutubeInfo {
  /** YouTube video metadata */
  metadata?: YoutubeMetadata;

  /** Downloaded video file path */
  videoPath?: string;

  /** Extracted audio file path */
  audioPath?: string;

  [key: string]: unknown;
}

export interface YoutubeMetadata {
  [key: string]: unknown;
}

export interface Output {
  /** SRT subtitle file path */
  srt?: string;

  /** VTT subtitle file path */
  vtt?: string;

  /** MLLM (Multimodal Large Language Model) output */
  mllm?: Mllm;

  /** Utterances data */
  utterances?: Utterance[];

  /** Media information */
  mediaInfo?: MediaInfo;

  /** Speaker information */
  speakerInfo?: SpeakerInfo;

  /** Speaker segments data */
  segments?: SpeakerSegment[];

  [key: string]: unknown;
}

export interface Mllm {
  [key: string]: unknown;
}

export interface Utterance {
  [key: string]: unknown;
}

export interface MediaInfo {
  [key: string]: unknown;
}

export interface SpeakerInfo {
  [key: string]: unknown;
}

export interface SpeakerSegment {
  [key: string]: unknown;
}


