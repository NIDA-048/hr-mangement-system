import DashboardLayout from "@/components/layout/DashboardLayout";
import EmployeeForm from "@/components/employees/EmployeeForm";
import EmployeeTable from "@/components/employees/EmployeeTable";


export default function EmployeesPage() {

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Employee Management
      </h1>


      <EmployeeForm />


      <EmployeeTable />


    </DashboardLayout>

  );

}