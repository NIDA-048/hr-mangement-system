import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardCards from "@/components/Dashboard/DashboardCards";
import CompanySelector from "@/components/company/CompanySelector";

export default function Home() {

  return (
    <DashboardLayout>

      <h1 className="text-3xl font-bold">
        HR Dashboard
      </h1>


      <p className="mt-2 text-gray-600">
        Manage your HR system.
      </p>

<CompanySelector />

      <DashboardCards />

    </DashboardLayout>
  );
}