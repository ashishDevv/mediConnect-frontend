import AuthForm from "@/components/auth/AuthForm";

export const metadata = {
  title: 'Patient Login - MediConnect',
  description: 'Sign in to your MediConnect account to access healthcare consultations.',
};

export default function PatientLoginPage() {
  return  <AuthForm type='login' userRole='patient'/>
}