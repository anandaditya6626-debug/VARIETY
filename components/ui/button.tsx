"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const variants = {
  default:
    "bg-maroon text-ivory shadow-soft hover:bg-[#8c2439] focus:outline-none focus:ring-2 focus:ring-maroon/40",
  outline:
    "border border-charcoal/10 bg-white text-charcoal hover:border-maroon/30 hover:bg-ivory",
  subtle:
    "bg-[#fff1e8] text-charcoal hover:bg-[#f1e0d7]",
};

const sizes = {
  default: "h-12 px-6 text-sm md:text-base",
  large: "h-14 px-8 text-base md:text-lg",
};

export type ButtonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
} & (React.ButtonHTMLAttributes<HTMLButtonElement> | React.AnchorHTMLAttributes<HTMLAnchorElement>);

export function Button({
  className,
  variant = "default",
  size = "default",
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition duration-300",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return <a className={classes} href={href} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} />;
  }

  return <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
