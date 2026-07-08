/**
 * Connectable-source tile for the integrations grid; lifts −4px on hover.
 */
export interface SourceTileProps {
  /** A --chip-* token. */
  color: string;
  /** Two-letter abbreviation. */
  letter: string;
  /** e.g. "Recipe blogs" */
  name: string;
  /** One-word category: Social, Video, Food, Newsletters… */
  kind: string;
}
export declare function SourceTile(props: SourceTileProps): JSX.Element;
