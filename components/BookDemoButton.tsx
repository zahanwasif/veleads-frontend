"use client";

import type { ComponentPropsWithoutRef } from "react";

import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";
import { Button, type ButtonVariant } from "./ui/Button";

type BookDemoButtonProps = Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "children"
> & {
  variant: ButtonVariant;
  size?: "md" | "sm";
  label?: string;
  arrow?: boolean;
};

export function BookDemoButton({
  label = "Book a strategy call",
  ...rest
}: BookDemoButtonProps) {
  return <Button {...rest} {...BOOKING_LINK_PROPS} label={label} href={BOOKING_URL} />;
}
