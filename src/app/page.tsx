"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/auth-client";
import { Loader2 } from "lucide-react";
import { BetterAuthActionButton } from "@/components/auth/better-auth-action-button";

export default function Home() {
  const { data: session, isPending: loading } = authClient.useSession();

  if (loading) {
    return (
      <div className="flex items-center justify-center mt-4">
        <Loader2 className="animate-spin" />
      </div>
    );
  }
  return (
    <div className="my-6 px-4 max-w-md mx-auto">
      <div className="text-center space-y-6">
        {session === null ? (
          <>
            <h1 className="text-3xl font-bold">
              Welcome to Next.js with Better Auth Crash Course!
            </h1>
            <Button variant={"default"} size={"lg"}>
              <Link href={"/auth/login"}>Sign In / Sign Up</Link>
            </Button>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold">
              Welcome, {session.user.name}!
            </h1>
            <div className="flex gap-4 justify-center items-center">
              <Button variant={"default"} size={"lg"}>
                <Link href={"/profile"}>Profile</Link>
              </Button>
              <BetterAuthActionButton
                variant={"destructive"}
                size={"lg"}
                action={() => authClient.signOut()}
                successMessage="Signed out successfully."
              >
                Sign Out
              </BetterAuthActionButton>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
