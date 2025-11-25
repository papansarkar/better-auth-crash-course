"use client";

import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";
import { authClient } from "@/lib/auth/auth-client";
import {
  SUPPORTED_OAUTH_PROVIDER_DETAILS,
  SUPPORTED_OAUTH_PROVIDERS,
} from "@/lib/auth/o-auth-providers";

export function SocialAuthButton() {
  return (
    <div className="w-full flex justify-between gap-3">
      {SUPPORTED_OAUTH_PROVIDERS.map((provider) => {
        const Icon = SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].Icon;

        // TODO: Add error handling and loading state

        return (
          <BetterAuthActionButton
            key={provider}
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2"
            action={() =>
              authClient.signIn.social({ provider, callbackURL: "/" })
            }
            successMessage={`Signed in with ${SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].name} successfully.`}
          >
            <Icon className="size-5" />
            {SUPPORTED_OAUTH_PROVIDER_DETAILS[provider].name}
          </BetterAuthActionButton>
        );
      })}
    </div>
  );
}
