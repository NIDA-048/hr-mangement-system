import { prisma } from "@/lib/prisma";
import DashboardLayout from "@/components/layout/DashboardLayout";


export default async function CompaniesPage() {

  const companies = await prisma.company.findMany({
    include: {
      owner: true,
      employees: true,
      designations: true,
    },
  });


  return (

    <DashboardLayout>

      <div className="p-8">


        <h1 className="text-3xl font-bold mb-6">
          Companies
        </h1>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


          {companies.map((company) => (

            <div
              key={company.id}
              className="rounded-xl border bg-white p-6 shadow"
            >

              <h2 className="text-xl font-bold">
                {company.name}
              </h2>


              <p className="text-gray-600 mt-2">
                {company.email}
              </p>


              <p className="text-gray-600">
                {company.phone}
              </p>


              <div className="mt-4">

                <p>
                  Employees:
                  <b> {company.employees.length}</b>
                </p>


                <p>
                  Designations:
                  <b> {company.designations.length}</b>
                </p>


              </div>


              <span className="inline-block mt-4 rounded bg-green-100 px-3 py-1 text-sm">
                {company.status}
              </span>


            </div>

          ))}


        </div>


      </div>

    </DashboardLayout>

  );
}