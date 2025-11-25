"use client";

import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";
import { authClient } from "@/lib/auth/auth-client";
import { useEffect, useRef, useState } from "react";

export function EmailVerification({ email }: { email: string }) {
  const providerUrl = getEmailProviderUrl(email);
  const [timeToNextResend, setTimeToNextResend] = useState(30);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Start countdown on first mount
  // biome-ignore lint/correctness/useExhaustiveDependencies: <>
  useEffect(() => {
    startCountdown();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  function startCountdown(time = 30) {
    // Clear any existing interval to avoid stacking
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTimeToNextResend(time);

    intervalRef.current = setInterval(() => {
      setTimeToNextResend((prev) => {
        if (prev <= 1) {
          // biome-ignore lint/style/noNonNullAssertion: <>
          clearInterval(intervalRef.current!);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground mt-2">
        We sent a verification link to <strong>{email}</strong>. Please check
        your inbox and click the link to verify your account.
      </p>

      {providerUrl && (
        <div className="flex flex-col gap-4">
          <a
            href={providerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-500 underline"
          >
            Open your email inbox →
          </a>

          <BetterAuthActionButton
            variant="outline"
            className="w-full"
            successMessage="Verification email sent."
            disabled={timeToNextResend > 0}
            action={() => {
              startCountdown();
              return authClient.sendVerificationEmail({
                email,
                callbackURL: "/",
              });
            }}
          >
            {timeToNextResend > 0
              ? `Resend Email (${timeToNextResend})`
              : "Resend Email"}
          </BetterAuthActionButton>
        </div>
      )}
    </div>
  );
}

// Provider URL resolver
function getEmailProviderUrl(email: string): string | null {
  const domain = email.split("@")[1].toLowerCase();

  const providers: Record<string, string> = {
    "gmail.com": "https://mail.google.com",
    "googlemail.com": "https://mail.google.com",
    "yahoo.com": "https://mail.yahoo.com",
    "ymail.com": "https://mail.yahoo.com",
    "rocketmail.com": "https://mail.yahoo.com",
    "outlook.com": "https://outlook.live.com/mail",
    "hotmail.com": "https://outlook.live.com/mail",
    "live.com": "https://outlook.live.com/mail",
    "msn.com": "https://outlook.live.com/mail",
    "icloud.com": "https://www.icloud.com/mail",
    "me.com": "https://www.icloud.com/mail",
    "mac.com": "https://www.icloud.com/mail",
    "protonmail.com": "https://mail.proton.me",
    "pm.me": "https://mail.proton.me",
    "zoho.com": "https://mail.zoho.com",
    "yandex.com": "https://mail.yandex.com",
  };

  return providers[domain] ?? `mailto:${email}`;
}
