import { Resend } from 'resend';

const RESEND_API_KEY = 're_7xarPUM9_96APNr794wMwi7AZHygEqKne';

export async function getUncachableResendClient() {
  return {
    client: new Resend(RESEND_API_KEY),
    fromEmail: "onboarding@resend.dev"
  };
}
