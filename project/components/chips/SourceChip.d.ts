/**
 * Lettered square chip identifying a content source (never a trademarked platform logo).
 */
export interface SourceChipProps {
  /** One of the --chip-* tokens, e.g. "var(--chip-youtube)". @default "var(--chip-news)" */
  color?: string;
  /** Two-letter abbreviation: Ig, Yt, X, Fb, Pi, Rb, Dy, Em, Nw, Wx. @default "Nw" */
  letter?: string;
  /** sm=26px (hero tiles), md=30px (feed rows), lg=34px (source tiles). @default "md" */
  size?: "sm" | "md" | "lg";
}
export declare function SourceChip(props: SourceChipProps): JSX.Element;
