/**
 * One elevated item in the Vantage feed: chip + title/meta + context tag.
 */
export interface FeedItemProps {
  /** A --chip-* token. */
  color: string;
  /** Two-letter abbreviation. */
  letter: string;
  /** Concrete, time-anchored headline. */
  title: string;
  /** "Source · context", e.g. "Recipe blog · dinner tonight". */
  meta: string;
  /** Short context label: "Dinner", "RSVP", "Tonight". */
  tag?: string;
}
export declare function FeedItem(props: FeedItemProps): JSX.Element;
