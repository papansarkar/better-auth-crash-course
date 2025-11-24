"use client";

import type { ComponentProps } from "react";
import { ActionButton } from "../ui/action-button";

export function BetterAuthActionButton({
  action,
  successMessage,
  ...props
}: Omit<ComponentProps<typeof ActionButton>, "action"> & {
  action: () => Promise<{ error: null | { message?: string } }>;
  successMessage?: string;
}) {
  return (
    <ActionButton
      {...props}
      action={async () => {
        const result = await action();
        if (result.error) {
          return {
            error: true,
            message: result.error.message || "Action Failed",
          };
        } else {
          return { error: false, message: successMessage };
        }
      }}
    />
  );
}
