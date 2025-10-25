import DepartmentForm from "@/customComponents/department/DepartmentForm";
import { useParams, useSearchParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { updateDepartment } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { type FormEvent } from "react";
import Error from "@/customComponents/main/Error";

type department = {
  name: string;
  teamLeader: string | any;
};

type ID = {
  id: string | undefined;
};

export default function DepartmentEdit() {
  const [searchParams] = useSearchParams();
  const { id } = useParams<ID>();

  const navigate = useNavigate();
  const {
    isPending,
    mutate,
    error: mutateError,
  } = useMutation({
    mutationFn: updateDepartment,
    onSuccess: () => {
      toast.success("Department has been Updated");
      navigate("/departments");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const data = Object.fromEntries(formData.entries()) as department;
    if (data.name.length > 3) {
      data.teamLeader = searchParams.get("TL");
      console.log({ data, id });
      mutate({ data, id });
    }
  }

  console.log(searchParams.get("TL"));
  {
  }
  return (
    <>
      <DepartmentForm
        submitHnadler={handleSubmit}
        mode="edit"
        loadingState={isPending}
      />
      {mutateError && <Error>Failed To Add Department</Error>}
    </>
  );
}
