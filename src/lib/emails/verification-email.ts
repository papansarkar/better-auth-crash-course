import { sendEmail } from "./send-email";

export async function sendVerificationEmail({
  user,
  url,
}: {
  user: { email: string; name: string };
  url: string;
}) {
  await sendEmail({
    meta: {
      description: "Please verify your address to complete registration.",
      link: url,
    },
    subject: "Verify Your Email Address",
    to: user.email,
  });
}
