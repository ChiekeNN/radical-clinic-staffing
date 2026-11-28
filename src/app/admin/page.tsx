import type { Metadata } from "next";
import { getSessionEmail } from "@/lib/auth";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Console",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const email = await getSessionEmail();
  const configured = Boolean(
    process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD,
  );

  if (!email) return <AdminLogin configured={configured} />;
  return <AdminDashboard email={email} />;
}