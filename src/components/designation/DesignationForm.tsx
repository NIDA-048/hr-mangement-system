"use client";

import { useState } from "react";
import { useCompany } from "@/context/CompanyContext";


export default function DesignationForm() {

  const { selectedCompany } = useCompany();


  const [form, setForm] = useState({
    title: "",
    description: "",
  });



  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  }



  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();


    if (!selectedCompany) return;


    await fetch("/api/designation", {

      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },


      body: JSON.stringify({

        ...form,

        companyId: selectedCompany.id,

      }),

    });


    alert("Designation created");


    setForm({
      title: "",
      description: "",
    });

  }



  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow border p-6 space-y-4"
    >

      <h2 className="text-2xl font-bold">
        Add Designation
      </h2>


      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Designation Title"
        className="w-full border rounded-lg p-3"
      />


      <input
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        className="w-full border rounded-lg p-3"
      />


      <button
        type="submit"
        className="bg-black text-white px-5 py-2 rounded-lg"
      >
        Create Designation
      </button>


    </form>

  );
}