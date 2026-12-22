import type { ComponentProps } from "react";
import "./action-button.css";

export type ButtonVariant = "primary" | "secondary" | "danger";

type ActionButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function ActionButton({
  variant = "primary",
  type = "button",
  ...rest
}: ActionButtonProps) {
  return <button type={type} className={`button button--${variant}`} {...rest} />;
}
