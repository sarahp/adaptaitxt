'use client'

import { useUser } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default function DashboardPage() {
  const { isSignedIn, user, isLoaded } = useUser();

  if (!isLoaded) {
    return <div>Loading...</div>
  }

  if (!isSignedIn) {
    redirect("/auth/sign-in");
  }

  if (isSignedIn) {
    return <div>Hello {user.firstName}!</div>
  }

  return <div>Welcome to your dashboard!</div>;
}
