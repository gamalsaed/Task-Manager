import { type ComponentPropsWithoutRef } from "react";
import { Input } from "@/components/ui/input";

type InputProps = {
  name: string;
  label: string;
} & ComponentPropsWithoutRef<"input">;

export default function FormInput({ name, label, ...props }: InputProps) {
  return (
    <p className="w-full flex flex-col gap-2">
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      <Input name={name} id={name} {...props} />
    </p>
  );
}
