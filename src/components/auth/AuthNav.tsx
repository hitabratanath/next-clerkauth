'use client';

import { UserButton, SignInButton, useUser } from '@clerk/nextjs';

export default function AuthNav() {
  const { isSignedIn } = useUser();

  return isSignedIn ? <UserButton afterSignOutUrl="/" /> : <SignInButton />;
}
