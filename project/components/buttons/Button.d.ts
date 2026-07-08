/**
 * Pill button. Primary (ink) for the main CTA, accent (terracotta) for waitlist/emphasis, outline for secondary.
 * @startingPoint section="Controls" subtitle="Ink / terracotta / outline pill buttons" viewport="420x80"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** @default "primary" */
  variant?: "primary" | "accent" | "outline";
  /** "md" = forms/CTAs (15px), "sm" = nav (14px, 10×20 pad). @default "md" */
  size?: "md" | "sm";
  children: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
