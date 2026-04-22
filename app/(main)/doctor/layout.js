import { Stethoscope } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { checkUser } from "@/lib/checkUser";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Doctor Dashboard - MediMeet",
  description: "Manage your appointments and availability",
};

export default async function DoctorDashboardLayout({ children }) {
  const user = await checkUser();
  
  if (user && user.role !== "DOCTOR" && user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <PageHeader icon={<Stethoscope />} title="Doctor Dashboard" />

      {children}
    </div>
  );
}
