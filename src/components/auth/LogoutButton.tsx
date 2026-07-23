"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";


export default function LogoutButton() {

  const router = useRouter();

  const { logout } = useAuth();


  function handleLogout() {

    logout();

    router.push("/login");

  }


  return (

    <button

  onClick={handleLogout}

  className="bg-zinc-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-zinc-700 transition"

>

  Login

</button>

  );

}