"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SignUpTab } from "./_components/sign-up-tab";
import { SignInTab } from "./_components/sign-in_tab";
import { Separator } from "@/components/ui/separator";
import { SocialAuthButton } from "./_components/social_auth_buttons";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    authClient.getSession().then((session) => {
      if (session.data !== null) {
        router.push("/");
      }
    });
  }, [router]);

  return (
    <div className="w-full max-w-md mx-auto">
      <Tabs defaultValue="signin" className="max-auto w-full my-6 px-4">
        <TabsList className="w-auto">
          <TabsTrigger value="signin">Sign In</TabsTrigger>
          <TabsTrigger value="signup">Sign Up</TabsTrigger>
        </TabsList>
        <TabsContent value="signin">
          <Card className="">
            <CardHeader className="text-2xl font-bold">
              <CardTitle>Sign In</CardTitle>
            </CardHeader>
            <CardContent>
              <SignInTab />
            </CardContent>
            <Separator />
            <CardFooter>
              <SocialAuthButton />
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signup">
          <Card className="">
            <CardHeader className="text-2xl font-bold">
              <CardTitle>Sign Up</CardTitle>
            </CardHeader>
            <CardContent>
              <SignUpTab />
            </CardContent>
            <Separator />
            <CardFooter>
              <SocialAuthButton />
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
