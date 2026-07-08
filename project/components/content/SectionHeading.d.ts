/**
 * Eyebrow + Newsreader h2 pair that opens every section.
 */
export interface SectionHeadingProps {
  /** Uppercase terracotta label above the heading, e.g. "The right things, at the right time". */
  eyebrow?: string;
  /** @default "left" */
  align?: "left" | "center";
  /** Peach eyebrow + paper heading for umber/photo surfaces. @default false */
  onDark?: boolean;
  /** @default 560 */
  maxWidth?: number;
  children: React.ReactNode;
}
export declare function SectionHeading(props: SectionHeadingProps): JSX.Element;
