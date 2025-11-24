import { sendEmail } from "./send-email";

export async function sendPasswordResetEmail({
  user,
  url,
}: {
  user: { email: string; name: string };
  url: string;
}) {
  return await sendEmail({
    meta: {
      description:
        "Please proceed with the reset password process by clicking the below link",
      link: url,
    },
    subject: "Reset Your Password",
    to: user.email,
  });
}
