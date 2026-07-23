"use client";

import { useState } from "react";
import { useCompany } from "@/context/CompanyContext";


export default function SalaryForm() {

  const { selectedCompany } = useCompany();


  const [form, setForm] = useState({

    employeeId: "",
    month: "",
    year: "",
    basicSalary: "",
    allowances: "",
    bonus: "",
    deductions: "",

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


    await fetch("/api/salaries", {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

      },


      body: JSON.stringify({

        employeeId: form.employeeId,

        companyId: selectedCompany.id,

        month: form.month,

        year: Number(form.year),

        basicSalary: Number(form.basicSalary),

        allowances: Number(form.allowances || 0),

        bonus: Number(form.bonus || 0),

        deductions: Number(form.deductions || 0),

      }),

    });


    alert("Salary created");


    setForm({

      employeeId: "",
      month: "",
      year: "",
      basicSalary: "",
      allowances: "",
      bonus: "",
      deductions: "",

    });


  }



  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow border p-6 space-y-4"
    >


      <h2 className="text-2xl font-bold">
        Add Salary
      </h2>



      <input
        name="employeeId"
        placeholder="Employee ID"
        value={form.employeeId}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="month"
        placeholder="Month"
        value={form.month}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="year"
        placeholder="Year"
        value={form.year}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="basicSalary"
        placeholder="Basic Salary"
        value={form.basicSalary}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="allowances"
        placeholder="Allowances"
        value={form.allowances}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="bonus"
        placeholder="Bonus"
        value={form.bonus}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />


      <input
        name="deductions"
        placeholder="Deductions"
        value={form.deductions}
        onChange={handleChange}
        className="w-full border rounded-lg p-3"
      />



      <button
        type="submit"
        className="bg-black text-white px-5 py-2 rounded-lg"
      >
        Create Salary
      </button>


    </form>

  );

}