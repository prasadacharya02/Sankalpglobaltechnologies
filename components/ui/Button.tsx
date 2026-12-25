import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "md" | "lg";

type BaseProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: "arrow-up-right" | "arrow-right" | "down" | "none";
  /** For screen readers when the label alone is ambiguous. */
  ariaLabel?: string;
};

type ButtonAsLink = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
  type?: never;
};

type ButtonAsButton = BaseProps & {
  href?: never;
  external?: never;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-lime text-ink hover:bg-lime-soft shadow-[0_0_0_0_rgba(201,255,61,0)] hover:shadow-[0_10px_40px_-12px_rgba(201,255,61,0.55)]",
  secondary:
    "border border-white/18 text-white bg-white/[0.02] hover:border-lime/60 hover:text-lime hover:bg-lime/[0.06]",
  ghost: "text-white/80 hover:text-lime",
};

const sizes: Record<ButtonSize, string> = {
  md: "text-[0.8rem] tracking-[0.02em] px-5 py-3 gap-2.5",
  lg: "text-[0.9rem] tracking-[0.01em] px-7 py-4 gap-3",
};

const iconMap = {
  "arrow-up-right": ArrowUpRight,
  "arrow-right": ArrowRight,
  none: null,
} as const;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    icon = "arrow-up-right",
    ariaLabel,
  } = props;

  const Icon = icon === "none" ? null : (iconMap[icon as keyof typeof iconMap] ?? ArrowUpRight);
  const classes = cn(
    "group/btn relative inline-flex items-center justify-center rounded-full font-semibold uppercase transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {Icon ? (
        <span
          className="relative z-10 flex size-6 items-center justify-center overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <Icon
            className="size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4"
            strokeWidth={2}
          />
          <Icon
            className="absolute size-4 -translate-x-4 translate-y-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
            strokeWidth={2}
          />
        </span>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external, onClick } = props;
    if (external) {
      const opensNewTab = /^https?:\/\//.test(href);
      return (
        <a
          href={href}
          onClick={onClick}
          {...(opensNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={classes}
          aria-label={ariaLabel}
          data-cursor="hover"
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={classes} aria-label={ariaLabel} data-cursor="hover">
        {inner}
      </Link>
    );
  }

  const { onClick, type = "button", disabled } = props as ButtonAsButton;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
      data-cursor="hover"
    >
      {inner}
    </button>
  );
}
