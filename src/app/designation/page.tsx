import DashboardLayout from "@/components/layout/DashboardLayout";
import DesignationForm from "@/components/designation/DesignationForm";
import DesignationTable from "@/components/designation/DesignationTable";


export default function DesignationPage() {

  return (

    <DashboardLayout>

      <h1 className="text-3xl font-bold mb-6">
        Designation Management
      </h1>


      <DesignationForm />


      <DesignationTable />


    </DashboardLayout>

  );

}