/**
 * Pricing tier card. Light = Free tier (outline CTA), dark = paid tier (terracotta CTA).
 */
export interface PricingCardProps {
  /** Tier label, e.g. "Vantage Plus". */
  name: string;
  /** e.g. "$6" */
  price: string;
  /** e.g. "/month" or "forever" */
  per: string;
  features: string[];
  /** CTA label, e.g. "Request early access". */
  cta: string;
  /** Ink background + paper text for the featured tier. @default false */
  dark?: boolean;
  /** Override CTA style. */
  ctaVariant?: "accent" | "outline";
}
export declare function PricingCard(props: PricingCardProps): JSX.Element;
