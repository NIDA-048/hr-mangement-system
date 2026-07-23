"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

type Employee = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  employeeCode: string;
  status: string;
  designation?: {
    title: string;
  };
};

export default function EmployeeTable() {

  const { selectedCompany } = useCompany();

  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {

    if (!selectedCompany) return;

    apiFetch(
      `/api/employees?companyId=${selectedCompany.id}`
    )
      .then((data) => {
        setEmployees(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [selectedCompany]);

  return (

    <div className="mt-6 bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-5">
        Employees List
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-100 border-b">

              <th className="px-4 py-3 text-left text-sm font-semibold border">
                Code
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold border">
                Name
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold border">
                Email
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold border">
                Designation
              </th>

              <th className="px-4 py-3 text-left text-sm font-semibold border">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {employees.length > 0 ? (

              employees.map((employee) => (

                <tr
                  key={employee.id}
                  className="border-b hover:bg-gray-50"
                >

                  <td className="px-4 py-3 border">
                    {employee.employeeCode}
                  </td>

                  <td className="px-4 py-3 border font-medium">
                    {employee.firstName} {employee.lastName}
                  </td>

                  <td className="px-4 py-3 border">
                    {employee.email}
                  </td>

                  <td className="px-4 py-3 border">
                    {employee.designation?.title || "N/A"}
                  </td>

                  <td className="px-4 py-3 border">

                    <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                      {employee.status}
                    </span>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No employees found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}