import DashboardLayout from "@/components/layout/DashboardLayout";
import ProjectForm from "@/components/projects/ProjectForm";
import ProjectTable from "@/components/projects/ProjectTable";


export default function ProjectsPage() {

  return (

    <DashboardLayout>


      <h1 className="text-3xl font-bold mb-6">
        Project Management
      </h1>


      <ProjectForm />


      <ProjectTable />


    </DashboardLayout>

  );

}