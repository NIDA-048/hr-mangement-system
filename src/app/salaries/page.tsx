import DashboardLayout from "@/components/layout/DashboardLayout";
import SalaryForm from "@/components/salary/SalaryForm";
import SalaryTable from "@/components/salary/SalaryTable";


export default function SalariesPage() {

  return (

    <DashboardLayout>


      <h1 className="text-3xl font-bold mb-6">
        Salary Management
      </h1>


      <SalaryForm />


      <SalaryTable />


    </DashboardLayout>

  );

}