import DepartmentForm from "@/customComponents/department/DepartmentForm.tsx";
import { useMutation } from "@tanstack/react-query";
import { createDepartment } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { type FormEvent } from "react";
import Error from "@/customComponents/main/Error";
type department = {
  name: string;
  teamLeader: string;
};

export default function NewDepartment() {
  const navigate = useNavigate();
  const {
    isPending,
    mutate,
    error: mutateError,
  } = useMutation({
    mutationFn: createDepartment,
    onSuccess: () => {
      toast.success("Department has been created");
      navigate("/departments");
    },
  });
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const data = Object.fromEntries(formData.entries()) as department;
    if (data.name.length > 3 && data.teamLeader !== "") {
      console.log(data);
      mutate(data);
    }
  }
  return (
    <>
      <DepartmentForm
        submitHnadler={handleSubmit}
        mode="new"
        loadingState={isPending}
      />
      {mutateError && <Error>Failed To Add Department</Error>}
    </>
  );
}
