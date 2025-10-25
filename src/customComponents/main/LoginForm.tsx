import { cn } from "@/lib/utils";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { loginAuth } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import { type LoginData } from "@/lib/utils";
import Error from "./Error";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { EyeOff, Eye } from "lucide-react";
import type { FormEvent } from "react";

type FormProps = React.ComponentProps<"div">;

export function LoginForm({ className, ...props }: FormProps) {
  const [eye, setEye] = useState<boolean>(true);

  function toggleEye() {
    setEye(!eye);
  }

  const navigate = useNavigate();
  const { error, mutate, isPending } = useMutation({
    mutationFn: loginAuth,
    onSuccess: () => {
      console.log("done");
      navigate("/");
    },
  });

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const extracedData = Object.fromEntries(
      formData.entries()
    ) as unknown as LoginData;
    mutate(extracedData);
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  name="email"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <div className=" relative">
                  <Input
                    id="password"
                    type={eye ? "password" : "text"}
                    name="password"
                    required
                  />
                  {eye && (
                    <EyeOff
                      onClick={toggleEye}
                      className="size-5 absolute right-4 top-2.5 cursor-pointer"
                    />
                  )}

                  {!eye && (
                    <Eye
                      onClick={toggleEye}
                      className="size-5 absolute right-4 top-2.5 cursor-pointer"
                    />
                  )}
                </div>
              </Field>
              <Field>
                <Button type="submit" disabled={isPending}>
                  {isPending ? <Spinner className="size-3" /> : "Login"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <div className="w-full flex justify-center">
          {error && <Error>Invalid Username or Password</Error>}
        </div>
      </Card>
    </div>
  );
}
