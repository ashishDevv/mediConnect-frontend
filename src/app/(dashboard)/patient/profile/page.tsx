import ProfilePage from "@/components/ProfilePage/ProfilePage";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Patient Profile | MediConnect",
  description: "View and manage your doctor profile in MediConnect platform.",
};

export default function Page() {
  return  <ProfilePage userType='patient'/>
}