"use client";

import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/users/logout", { method: "POST" });
    router.push("/dashboard/login");
    router.refresh();
  }

  return (
    <button
      onClick={logout}
      className="text-left text-xs text-gray-400 hover:text-white cursor-pointer"
    >
      Keluar
    </button>
  );
}
