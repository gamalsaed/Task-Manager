import { LoginForm } from "@/customComponents/main/LoginForm";
import type { FormEvent } from "react";
export default function Login() {
  return (
    <div className="p-15 max-sm:px-3">
      <LoginForm className="w-full" />
    </div>
  );
}
