import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "primary-action bg-accent text-canvas px-5 hover:bg-ink",
  secondary: "border border-control px-5 hover:text-accent",
  text: "text-accent underline underline-offset-4 hover:text-ink",
  icon: "w-11 border border-divider hover:bg-surface hover:text-accent",
};

type Style = { variant?: keyof typeof variants };

function classes(variant: Style["variant"] = "primary") {
  return `inline-flex min-h-11 items-center justify-center gap-2 rounded-control text-sm font-medium ${variants[variant]}`;
}

export function Button({ variant, ...props }: Style & Omit<ComponentProps<"button">, "className">) {
  return <button type="button" className={classes(variant)} {...props} />;
}

export function ActionLink({ variant, ...props }: Style & Omit<ComponentProps<typeof Link>, "className">) {
  return <Link className={classes(variant)} {...props} />;
}
