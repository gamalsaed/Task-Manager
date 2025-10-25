import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
import { CustomSelect } from "@/customComponents/main/SelectRole.tsx";
import { type User } from "@/lib/utils";
import { getUsers } from "@/lib/utils";
import FormInput from "@/customComponents/main/FornInput";
import type { FormEvent } from "react";

type DepartmentProps = {
  submitHnadler: (event: FormEvent<HTMLFormElement>) => void;
  mode: "edit" | "new";
  loadingState: boolean;
};

export default function DepartmentForm({
  submitHnadler,
  mode,
  loadingState,
}: DepartmentProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (error || `${data}`.includes("404")) {
    console.log(data);
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  if (isLoading) {
    return <Spinner className="size-8" />;
  }
  let users = [];
  if (!`${data}`.includes("404")) {
    users = data.filter(
      (user: User) => user.role === "TeamLeader" && !user.team
    );
    users = users.map((user: User) => {
      return { name: user.name, id: user._id };
    });
  }

  return (
    <div>
      <form className="flex flex-col gap-5" onSubmit={submitHnadler}>
        <FormInput
          name="name"
          label={`${mode === "new" ? "Department Name" : "New Name"}`}
          placeholder={`${
            mode === "new" ? "Enter Your Department Name" : "Chose a new name"
          }`}
        />

        <p
          className={`flex flex-col gap-3 font-semibold ${
            mode === "edit" && "hidden"
          }`}
        >
          <label htmlFor="">Team Leader</label>
          <CustomSelect title="Team Leaders" name="teamLeader" data={users} />
        </p>

        <Button disabled={loadingState}>
          {loadingState ? <Spinner className="size-3" /> : "Create Department"}
        </Button>
      </form>
    </div>
  );
}
