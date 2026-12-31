/**
 * Real customer reviews only, copied with the customer's OK (e.g. from Google or Facebook).
 * While this list is empty the reviews section is not shown at all.
 */
export interface Review {
  name: string;
  /** e.g. "اشترى تويوتا فورتشنر" */
  car?: string;
  /** 1 to 5, only if the customer gave one */
  rating?: number;
  text: string;
  /** Where it was posted, e.g. "Google" or "فيسبوك" */
  source?: string;
}

export const reviews: Review[] = [];
