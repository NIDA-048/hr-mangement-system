"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

type Salary = {
  id: string;
  month: string;
  year: number;
  basicSalary: number;
  netSalary: number;
  paymentStatus: string;

  employee: {
    firstName: string;
    lastName: string;
  };
};

export default function SalaryTable() {

  const { selectedCompany } = useCompany();

  const [salaries, setSalaries] = useState<Salary[]>([]);

  useEffect(() => {

    if (!selectedCompany) return;

    apiFetch(
      `/api/salaries?companyId=${selectedCompany.id}`
    )
      .then((data) => {
        setSalaries(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [selectedCompany]);

  return (

    <div className="mt-6 bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-5">
        Salary History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-100 border">

              <th className="p-3 border text-left">
                Employee
              </th>

              <th className="p-3 border text-left">
                Month
              </th>

              <th className="p-3 border text-left">
                Basic Salary
              </th>

              <th className="p-3 border text-left">
                Net Salary
              </th>

              <th className="p-3 border text-left">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {salaries.length > 0 ? (

              salaries.map((salary) => (

                <tr
                  key={salary.id}
                  className="border hover:bg-gray-50"
                >

                  <td className="p-3 border">
                    {salary.employee.firstName} {salary.employee.lastName}
                  </td>

                  <td className="p-3 border">
                    {salary.month} {salary.year}
                  </td>

                  <td className="p-3 border">
                    {salary.basicSalary}
                  </td>

                  <td className="p-3 border font-semibold">
                    {salary.netSalary}
                  </td>

                  <td className="p-3 border">
                    {salary.paymentStatus}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={5}
                  className="text-center py-6 text-gray-500"
                >
                  No Salary Records Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}