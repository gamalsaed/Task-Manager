import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import type { ReactNode } from "react";

type ErrorProps = {
  children: ReactNode;
};

export default function Error({ children }: ErrorProps) {
  return (
    <Alert variant="destructive" className="w-fit h-fit">
      <AlertCircleIcon />
      <AlertTitle>{children}</AlertTitle>
    </Alert>
  );
}
