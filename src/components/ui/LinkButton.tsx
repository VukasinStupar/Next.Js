import Link from "next/link";
import type { ComponentProps } from "react";
import type { ButtonVariant } from "./ActionButton";
import "./action-button.css";

type LinkButtonProps = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function LinkButton({ variant = "secondary", ...rest }: LinkButtonProps) {
  return <Link className={`button button--${variant}`} {...rest} />;
}
