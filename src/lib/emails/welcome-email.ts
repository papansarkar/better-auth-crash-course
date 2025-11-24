import { sendEmail } from "./send-email";

export async function sendWelcomeEmail({
  user,
}: {
  user: { name: string; email: string };
}) {
  await sendEmail({
    meta: {
      description: "Thank you for registering to our app.",
    },
    subject: `Welcome to our app, ${user.name}`,
    to: user.email,
  });
}
