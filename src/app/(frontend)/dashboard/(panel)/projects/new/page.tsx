import ProjectForm from "../ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold text-primary-dark">Tambah Proyek</h1>
      <ProjectForm />
    </div>
  );
}
