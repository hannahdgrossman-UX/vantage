/**
 * Vantage pillar mark + Newsreader wordmark lockup.
 * @startingPoint section="Brand" subtitle="Pillar mark + wordmark lockup" viewport="240x80"
 */
export interface LogoProps {
  /** "md" = nav (30px mark / 26px wordmark), "sm" = footer (22/20). @default "md" */
  size?: "sm" | "md";
  /** Paper pillars + soft terracotta for umber/photo surfaces. @default false */
  onDark?: boolean;
  /** Render only the pillar SVG, no wordmark. @default false */
  markOnly?: boolean;
}
export declare function Logo(props: LogoProps): JSX.Element;
