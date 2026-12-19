import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: await headers() });
  if (user) redirect("/dashboard");

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-5">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <h1 className="text-2xl font-bold text-primary-dark">
          Masuk Dashboard
        </h1>
        <p className="text-sm text-text-muted mt-1 mb-6">
          Kelola konten website Karya Abadi Bangunan.
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
