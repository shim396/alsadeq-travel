import { cn } from '../utils/cn';

/**
 * Renders the authentic circular globe + "S" + orange plane emblem
 * cropped surgically from the original 1240×1240 PDF logo extraction.
 */
export function BrandGlobeMark({
  className,
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="308 214 664 536"
      className={cn('shrink-0 mix-blend-multiply select-none', className)}
      aria-hidden="true"
    >
      <image
        href={`${import.meta.env.BASE_URL}brand/alsadeq-logo.jpg`}
        x="0"
        y="0"
        width="1240"
        height="1240"
        preserveAspectRatio="xMidYMid meet"
      />
    </svg>
  );
}

/**
 * Crisp minimalist amber-orange aircraft silhouette echoing the logo's plane,
 * oriented pointing right (+X axis) so transform rotation aligns cleanly with flight arcs.
 */
export function SadeqPlaneIcon({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M60.5 32c0-2.1-3.4-4-8.4-4.2l-13.2-.4L23.5 7.7c-.8-1-2.1-1.5-3.4-1.3l-2.6.4c-1.1.2-1.7 1.3-1.2 2.3L24 27.6l-11.2.4-6-6.2c-.6-.6-1.5-.9-2.4-.7l-1.9.3c-.9.2-1.4 1.1-1 1.9L6 32l-4.5 8.7c-.4.8.1 1.7 1 1.9l1.9.3c.9.2 1.8-.1 2.4-.7l6-6.2 11.2.4-7.7 18.5c-.5 1 .1 2.1 1.2 2.3l2.6.4c1.3.2 2.6-.3 3.4-1.3l15.4-19.7 13.2-.4c5-.2 8.4-2.1 8.4-4.2Z" />
    </svg>
  );
}
