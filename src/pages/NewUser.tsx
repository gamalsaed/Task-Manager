import { useState, type FormEvent } from "react";
import FormInput from "@/customComponents/main/FornInput";
import { CustomSelect } from "@/customComponents/main/SelectRole.tsx";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getTeams } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
import { signUp, type signUpArg } from "@/lib/utils";
import { type Team } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
const role = [
  {
    id: "Manager",
    name: "Manager",
  },
  {
    id: "TeamLeader",
    name: "Team Leader",
  },
  {
    id: "Employee",
    name: "Employee",
  },
];

export default function NewUser() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });
  const [validationError, setValidationError] = useState<string>("");

  const {
    mutate,
    error: signUpError,
    isPending,
  } = useMutation({
    mutationFn: signUp,
    onSuccess: () => {
      toast.success("User has been created");
      navigate("/users");
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const extracedData = Object.fromEntries(
      formData.entries()
    ) as unknown as signUpArg;

    if (!extracedData.team) {
      extracedData.team = "";
    }

    if (
      extracedData.cPassword === extracedData.password ||
      extracedData.email.includes("@") ||
      extracedData.titleJop ||
      extracedData.role ||
      extracedData.name
    ) {
      console.log(extracedData);
      mutate(extracedData);
    } else {
      if (extracedData.cPassword !== extracedData.password) {
        setValidationError("Password dosen't match");
        return;
      }
      setValidationError("Please Fill out all fields");
    }
  }

  if (error || data === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  if (isLoading) {
    return <Spinner className="size-8" />;
  }
  let filterResult = [];
  if (data.allTeams) {
    filterResult = data.allTeams.map((team: Team) => {
      return { name: team.name, id: team._id };
    });
  }
  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
      <div className="flex w-full gap-5">
        <FormInput
          name="name"
          label="Name"
          placeholder="Emter Your Name"
          required
        />
        <FormInput
          name="email"
          label="Email"
          placeholder="Emter Your Email"
          type="email"
          required
        />
      </div>
      <div className="flex w-full gap-5">
        <FormInput
          name="password"
          label="Password"
          type="password"
          placeholder="Emter Your Password"
          required
        />
        <FormInput
          name="cPassword"
          label="Confim Password"
          type="password"
          placeholder="Emter Your Password again"
          required
        />
      </div>
      <FormInput
        name="phone"
        label="Phone"
        placeholder="Emter Your Phone"
        required
      />
      <p className="flex flex-col gap-3 font-semibold">
        <label htmlFor="">Role</label>
        <CustomSelect title="Role" name="role" data={role} />
      </p>

      <p className="flex flex-col gap-3 font-semibold">
        <label htmlFor="">Team</label>
        <CustomSelect title="Team" name="team" data={filterResult} />
      </p>

      <FormInput
        name="titleJop"
        label="Job Title"
        placeholder="Emter Your Job Title"
        required
      />
      <div className="flex justify-center">
        {validationError && <Error>{validationError}</Error>}
        {signUpError && <Error>{signUpError.message}</Error>}
      </div>
      <Button>
        {isPending ? <Spinner className="size-3" /> : "Create user"}
      </Button>
    </form>
  );
}
