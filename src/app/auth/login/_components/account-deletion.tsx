"use client";

import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";
import { authClient } from "@/lib/auth/auth-client";

export function AccountDeletion() {
  return (
    <BetterAuthActionButton
      requireAreYouSure
      variant="destructive"
      className="w-full"
      action={() => authClient.deleteUser({ callbackURL: "/" })}
      successMessage="Account deletion initiated. Please check your email to confirm."
    >
      Delete Account Permanently
    </BetterAuthActionButton>
  );
}
