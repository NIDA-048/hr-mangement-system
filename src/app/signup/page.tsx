"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {


  const router = useRouter();


  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");


  const [loading, setLoading] =
    useState(false);


  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");





  async function handleSignup(
    e: React.FormEvent
  ) {

    e.preventDefault();


    setLoading(true);
    setError("");
    setSuccess("");



    try {


      const response =
        await fetch("/api/auth/signup", {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },


          body: JSON.stringify({

            name,
            email,
            password,

          }),

        });



      const data =
        await response.json();



      if (!response.ok) {

        setError(
          data.message ||
          "Signup failed"
        );

        return;

      }



      setSuccess(
        "Signup successful. Redirecting to login..."
      );


      setTimeout(() => {

        router.push("/login");

      }, 1500);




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

        onSubmit={handleSignup}

        className="bg-white p-8 rounded-xl shadow-md w-96"

      >


        <h1 className="text-2xl font-bold mb-6">
          Create Account
        </h1>



        {error && (

          <p className="text-red-500 mb-4">
            {error}
          </p>

        )}



        {success && (

          <p className="text-green-600 mb-4">
            {success}
          </p>

        )}






        <input

          type="text"

          placeholder="Name"

          value={name}

          onChange={(e)=>
            setName(e.target.value)
          }

          className="border p-3 w-full rounded mb-4"

        />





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
            ? "Creating..."
            : "Signup"
          }


        </button>

<p className="text-center text-sm text-gray-600 mt-5">
  Already have an account?{" "}
  <Link
    href="/login"
    className="text-blue-600 hover:underline font-medium"
  >
    Login
  </Link>
</p>

      </form>


    </div>

  );

}