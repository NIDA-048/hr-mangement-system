"use client";

import { useEffect, useState } from "react";
import StatsCard from "../Dashboard/StatsCard";
import { useCompany } from "@/context/CompanyContext";
import { apiFetch } from "@/lib/api";

export default function DashboardCards() {

  const { selectedCompany } = useCompany();

  const [employees, setEmployees] = useState(0);
  const [salaries, setSalaries] = useState(0);
  const [projects, setProjects] = useState(0);
  const [designations, setDesignations] = useState(0);

  useEffect(() => {

    if (!selectedCompany) return;

    async function fetchData() {

      const companyId = selectedCompany!.id;

      try {

        const [
          employeesData,
          salariesData,
          projectsData,
          designationsData,
        ] = await Promise.all([

          apiFetch(`/api/employees?companyId=${companyId}`),

          apiFetch(`/api/salaries?companyId=${companyId}`),

          apiFetch(`/api/projects?companyId=${companyId}`),

          apiFetch(`/api/designation?companyId=${companyId}`),

        ]);

        setEmployees(
          Array.isArray(employeesData)
            ? employeesData.length
            : 0
        );

        setSalaries(
          Array.isArray(salariesData)
            ? salariesData.length
            : 0
        );

        setProjects(
          Array.isArray(projectsData)
            ? projectsData.length
            : 0
        );

        setDesignations(
          Array.isArray(designationsData)
            ? designationsData.length
            : 0
        );

      } catch (error) {

        console.error("Dashboard fetch error:", error);

      }

    }

    fetchData();

  }, [selectedCompany]);

  return (

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

      <StatsCard
        title="Employees"
        value={employees}
      />

      <StatsCard
        title="Designations"
        value={designations}
      />

      <StatsCard
        title="Salaries"
        value={salaries}
      />

      <StatsCard
        title="Projects"
        value={projects}
      />

    </div>

  );

}