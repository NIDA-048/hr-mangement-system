"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";

export default function LoginPage() {


  const router = useRouter();


  const { login } = useAuth();



  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  const [loading, setLoading] =
    useState(false);


  const [error, setError] =
    useState("");




  async function handleLogin(
    e: React.FormEvent
  ) {

    e.preventDefault();


    setLoading(true);
    setError("");



    try {


      const response =
        await fetch("/api/auth/login", {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },


          body: JSON.stringify({

            email,
            password,

          }),

        });



      const data =
        await response.json();



      if (!response.ok) {

        setError(
          data.message ||
          "Invalid credentials"
        );

        return;

      }



      login(
        data.token,
        data.user
      );



      router.push("/");


    } catch (error) {


      setError(
        "Something went wrong"
      );


    } finally {

      setLoading(false);

    }

  }





  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">


      <form

        onSubmit={handleLogin}

        className="bg-white p-8 rounded-xl shadow-md w-96"

      >


        <h1 className="text-2xl font-bold mb-6">
          Login
        </h1>



        {error && (

          <p className="text-red-500 mb-4">
            {error}
          </p>

        )}



        <input

          type="email"

          placeholder="Email"

          value={email}

          onChange={(e)=>
            setEmail(e.target.value)
          }

          className="border p-3 w-full rounded mb-4"

        />



        <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e)=>
            setPassword(e.target.value)
          }

          className="border p-3 w-full rounded mb-4"

        />




        <button

          disabled={loading}

          className="bg-black text-white w-full py-3 rounded"

        >

          {loading
            ? "Logging in..."
            : "Login"
          }


        </button>

<p className="text-center text-sm text-gray-600 mt-5">
  Don't have an account?{" "}
  <Link
    href="/signup"
    className="text-blue-600 hover:underline font-medium"
  >
    Sign Up
  </Link>
</p>

      </form>


    </div>

  );

}