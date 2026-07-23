"use client";

import { useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

export default function EmployeeForm() {

  const { selectedCompany } = useCompany();


  const [form, setForm] = useState({
    employeeCode: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    joiningDate: "",
    designationId: "",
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


  await apiFetch("/api/employees", {

  method: "POST",

  body: JSON.stringify({

    ...form,

    companyId: selectedCompany.id,

  }),

});  


    alert("Employee created");


  }



  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white shadow rounded-lg p-5 space-y-4"
    >

      <h2 className="text-xl font-bold">
        Add Employee
      </h2>


      <input
        name="employeeCode"
        placeholder="Employee Code"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="firstName"
        placeholder="First Name"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="lastName"
        placeholder="Last Name"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="address"
        placeholder="Address"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        type="date"
        name="joiningDate"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <input
        name="designationId"
        placeholder="Designation ID"
        onChange={handleChange}
        className="border p-2 w-full rounded"
      />


      <button
        type="submit"
        className="bg-black text-white px-5 py-2 rounded"
      >
        Create Employee
      </button>


    </form>

  );
}