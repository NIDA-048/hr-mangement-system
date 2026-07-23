"use client";

import LogoutButton from "@/components/auth/LogoutButton";

export default function Header() {
  return (
    <header className="h-16 border-b flex items-center justify-between px-6">

      <h2 className="text-xl font-semibold">
        Dashboard
      </h2>


      <div className="flex items-center gap-4">

        <div>
          HR User
        </div>


        <LogoutButton />

      </div>

    </header>
  );
}