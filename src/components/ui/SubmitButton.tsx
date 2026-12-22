"use client";

import type { ComponentProps } from "react";
import { useFormStatus } from "react-dom";
import { ActionButton } from "./ActionButton";

/** Dugme koje se samo zaključa dok server akcija njegove forme traje. */
export function SubmitButton(props: ComponentProps<typeof ActionButton>) {
  const { pending } = useFormStatus();
  return <ActionButton {...props} type="submit" disabled={pending} />;
}
