import { checkUser } from "@/lib/checkUser";
import { redirect } from "next/navigation";

export const metadata = {
  title: "My Appointments - CareMeet",
  description: "Manage your medical appointments",
};

export default async function AppointmentsLayout({ children }) {
  const user = await checkUser();
  
  if (user && user.role !== "PATIENT" && user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {children}
    </div>
  );
}
