const MESSAGES: Record<string, string> = {
  "auth/invalid-credential": "The email or password is not correct.",
  "auth/user-not-found": "The email or password is not correct.",
  "auth/wrong-password": "The email or password is not correct.",
  "auth/invalid-email": "This email address is not valid.",
  "auth/email-already-in-use":
    "This email already has an account. Sign in instead.",
  "auth/weak-password": "Use a password with at least 6 characters.",
  "auth/too-many-requests": "Too many attempts. Please wait a few minutes.",
  "auth/network-request-failed": "You seem to be offline. Please try again.",
  "auth/popup-closed-by-user":
    "The Google window was closed before you signed in.",
  "auth/popup-blocked":
    "Your browser blocked the Google window. Allow pop-ups and try again.",
};

export function getAuthErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? "";
  return MESSAGES[code] ?? "Something went wrong. Please try again.";
}
