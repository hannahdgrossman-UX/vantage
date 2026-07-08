/**
 * Email + pill CTA row with built-in submitted state and success line. The page's only form pattern.
 * @startingPoint section="Controls" subtitle="Waitlist email capture with success state" viewport="560x120"
 */
export interface EmailCaptureProps {
  /** @default "Request early access" */
  cta?: string;
  /** @default "Requested ✓" */
  doneCta?: string;
  /** @default "You're on the list — we'll be in touch soon." */
  confirmation?: string;
  /** Button variant: "primary" (hero) or "accent" (waitlist band). @default "primary" */
  variant?: "primary" | "accent";
  onSubmit?: (email: string) => void;
}
export declare function EmailCapture(props: EmailCaptureProps): JSX.Element;
