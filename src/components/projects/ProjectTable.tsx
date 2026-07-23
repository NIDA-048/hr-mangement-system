"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

type Project = {
  id: string;
  name: string;
  description: string;
  status: string;
  startDate: string;
  endDate: string | null;
};

export default function ProjectTable() {

  const { selectedCompany } = useCompany();

  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {

    if (!selectedCompany) return;

    apiFetch(
      `/api/projects?companyId=${selectedCompany.id}`
    )
      .then((data) => {
        setProjects(data);
      })
      .catch((error) => {
        console.log(error);
      });

  }, [selectedCompany]);

  return (

    <div className="mt-6 bg-white rounded-xl shadow border p-6">

      <h2 className="text-2xl font-bold mb-5">
        Projects List
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="bg-gray-100 border">

              <th className="p-3 border text-left">
                Project Name
              </th>

              <th className="p-3 border text-left">
                Description
              </th>

              <th className="p-3 border text-left">
                Status
              </th>

              <th className="p-3 border text-left">
                Start Date
              </th>

            </tr>

          </thead>

          <tbody>

            {projects.length > 0 ? (

              projects.map((project) => (

                <tr
                  key={project.id}
                  className="border hover:bg-gray-50"
                >

                  <td className="p-3 border font-medium">
                    {project.name}
                  </td>

                  <td className="p-3 border">
                    {project.description}
                  </td>

                  <td className="p-3 border">
                    {project.status}
                  </td>

                  <td className="p-3 border">
                    {new Date(project.startDate).toLocaleDateString()}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={4}
                  className="text-center py-6 text-gray-500"
                >
                  No Projects Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );

}