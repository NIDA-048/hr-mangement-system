"use client";

import { useEffect, useState } from "react";
import { useCompany } from "@/context/CompanyContext";
import { apiClient } from "@/lib/apiClient";


type Company = {
  id: string;
  name: string;
};


export default function CompanySelector() {

  const [companies, setCompanies] =
    useState<Company[]>([]);


  const {
    selectedCompany,
    setSelectedCompany,
  } = useCompany();



  useEffect(() => {

    async function fetchCompanies() {

      const data = await apiClient(
        "/api/companies"
      );


      if (!Array.isArray(data)) {
        return;
      }


      setCompanies(data);


      if (data.length > 0 && !selectedCompany) {

        setSelectedCompany(data[0]);

      }

    }


    fetchCompanies();


  }, []);




  return (

    <div className="mb-6">


      <label className="block text-sm font-medium mb-2">
        Select Company
      </label>



      <select

        value={selectedCompany?.id || ""}

        onChange={(e) => {

          const company =
            companies.find(
              (item) =>
                item.id === e.target.value
            );


          if (company) {

            setSelectedCompany(company);

          }

        }}

        className="border rounded-lg px-4 py-2 w-64"

      >


        {companies.map((company) => (

          <option
            key={company.id}
            value={company.id}
          >

            {company.name}

          </option>

        ))}


      </select>



      {selectedCompany && (

        <p className="mt-2 text-sm text-gray-600">

          Selected: {selectedCompany.name}

        </p>

      )}


    </div>

  );

}