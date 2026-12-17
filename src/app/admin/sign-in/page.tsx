import { SignedOut, SignInButton } from "@clerk/nextjs";

import { SignedIn } from "@clerk/nextjs";

import { UserButton } from "@clerk/nextjs";

export default async function AdminSignInPage() {
  return (
    <main className="min-h-screen p-8">
      <SignedOut>
        <SignInButton />
        {/* <SignUpButton>
                    <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                        Sign Up
                    </button>
                </SignUpButton> */}
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </main>
  );
}
