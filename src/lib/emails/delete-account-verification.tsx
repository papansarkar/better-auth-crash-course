import { sendEmail } from "./send-email";

export async function sendDeleteAccountVerificationEmail({
  user,
  url,
}: {
  user: { email: string; name: string };
  url: string;
}) {
  await sendEmail({
    meta: {
      description: "Please, confirm your account deletion.",
      link: url,
    },
    subject: "Delete your account.",
    to: user.email,
  });
}
