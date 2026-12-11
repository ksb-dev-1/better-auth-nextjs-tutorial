"use client";

import { useState, useTransition } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { ActionButton } from "@/components/action-button";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { ROUTES } from "@/lib/navigation-paths";

export function SignOutButton() {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function handleSignOut() {
    setSigningOut(true);

    // Deletes the session in the database and clears the cookie.
    const { error } = await authClient.signOut();

    if (error) {
      toast.error(getAuthErrorMessage(error));
      setSigningOut(false);
      return;
    }

    toast.success("Signed out.");

    startTransition(() => {
      // replace(): the Back button shouldn't return to the dashboard.
      router.replace(ROUTES.SIGN_IN);
      // Empties the browser's router cache, which may still hold signed-in
      // pages (getCurrentUser uses "use cache: private").
      router.refresh();
    });
  }

  return (
    <ActionButton
      type="button"
      variant="outline"
      className="w-full"
      loading={signingOut || isPending}
      onClick={handleSignOut}
    >
      Sign out
    </ActionButton>
  );
}
