/**
 * Beta-list quote card: serif italic quote + initials avatar attribution.
 */
export interface TestimonialCardProps {
  /** No surrounding quote marks — the card adds curly quotes. */
  quote: string;
  initials: string;
  name: string;
  /** e.g. "Product designer" */
  role: string;
  /** Avatar background; a --chip-* token. */
  color?: string;
}
export declare function TestimonialCard(props: TestimonialCardProps): JSX.Element;
