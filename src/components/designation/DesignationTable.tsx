"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

type Designation = {
  id: string;
  title: string;
  description: string;
};

export default function DesignationTable() {

  const { selectedCompany } = useCompany();

  const [designations, setDesignations] = useState<Designation[]>([]);

  useEffect(() => {

    if (!selectedCompany) return;

    apiFetch(
      `/api/designation?companyId=${selectedCompany.id}`
    )
      .then((data) => {
        setDesignations(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [selectedCompany]);

  return (

    <div className="mt-6 bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-5">
        Designations List
      </h2>

      <table className="w-full border-collapse">

        <thead>

          <tr className="bg-gray-100 border">

            <th className="p-3 border text-left">
              Title
            </th>

            <th className="p-3 border text-left">
              Description
            </th>

          </tr>

        </thead>

        <tbody>

          {designations.length > 0 ? (

            designations.map((item) => (

              <tr
                key={item.id}
                className="border hover:bg-gray-50"
              >

                <td className="p-3 border font-medium">
                  {item.title}
                </td>

                <td className="p-3 border">
                  {item.description}
                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan={2}
                className="text-center py-6 text-gray-500"
              >
                No Designations Found
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}