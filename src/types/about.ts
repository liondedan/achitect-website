export type ContentBlock =
  | {
      type: 'text';
      content: string;
    }
  | {
      type: 'image';
      url: string;
      altText: string;
      /** Intrinsic pixel size of the file, so the layout doesn't shift on load. */
      width: number;
      height: number;
    };

export interface AboutMe {
  contentBlocks: ContentBlock[];
}
