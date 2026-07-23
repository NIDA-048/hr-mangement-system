"use client";

import { useState } from "react";
import { useCompany } from "@/context/CompanyContext";


export default function ProjectForm() {

  const { selectedCompany } = useCompany();


  const [form, setForm] = useState({

    name: "",
    description: "",
    startDate: "",
    endDate: "",
    status: "PLANNED",

  });



  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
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



    await fetch("/api/projects", {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

      },


      body: JSON.stringify({

        ...form,

        companyId: selectedCompany.id,

      }),


    });


    alert("Project created");


    setForm({

      name: "",
      description: "",
      startDate: "",
      endDate: "",
      status: "PLANNED",

    });


  }



  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow border p-6 space-y-4"
    >


      <h2 className="text-2xl font-bold">
        Add Project
      </h2>



      <input

        name="name"

        placeholder="Project Name"

        value={form.name}

        onChange={handleChange}

        className="w-full border rounded-lg p-3"

      />



      <input

        name="description"

        placeholder="Project Description"

        value={form.description}

        onChange={handleChange}

        className="w-full border rounded-lg p-3"

      />



      <input

        type="date"

        name="startDate"

        value={form.startDate}

        onChange={handleChange}

        className="w-full border rounded-lg p-3"

      />



      <input

        type="date"

        name="endDate"

        value={form.endDate}

        onChange={handleChange}

        className="w-full border rounded-lg p-3"

      />



      <select

        name="status"

        value={form.status}

        onChange={handleChange}

        className="w-full border rounded-lg p-3"

      >

        <option value="PLANNED">
          Planned
        </option>


        <option value="IN_PROGRESS">
          In Progress
        </option>


        <option value="COMPLETED">
          Completed
        </option>


      </select>



      <button

        type="submit"

        className="bg-black text-white px-5 py-2 rounded-lg"

      >
        Create Project

      </button>



    </form>

  );

}