import { useState, type FormEvent } from "react";
import FormInput from "../main/FornInput";
import { Textarea } from "@/components/ui/textarea";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getTeams, createProject } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import Error from "../main/Error";
import SelectTeam from "./SelectTeam";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
export default function ProjectForm() {
  type State = {
    _id: string;
    name: string;
  };
  const [value, setValue] = useState<State[]>([]);
  const { data, isLoading, error } = useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });

  const {
    mutate,
    isPending,
    error: projectError,
  } = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      toast.success("Project has been created");
    },
  });
  if (isLoading) {
    return <Spinner className="size-8" />;
  }

  if (error) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }
  if (data.allTeams.length === 0) {
    return <div>You don't have any Department to assign a project to it</div>;
  }

  function handleAddTeam(val: State) {
    for (let i = 0; i < value.length; i++) {
      if (val._id === data.allTeams[i]._id) {
        return;
      }
    }
    setValue((prev) => [...prev, val]);
  }

  function handleRemoveItem(i: number) {
    setValue((prev) => {
      const copy = prev.filter((item, index) => {
        return index !== i;
      });
      return copy;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    type Task = {
      name: string;
      description: string;
      teams: any[];
    };

    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const data = Object.fromEntries(formData.entries()) as unknown as Task;
    data.teams = value.map((item) => item._id);
    if (value.length > 0 && data.description && data.name) {
      mutate(data);
    }
  }
  return (
    <form className="flex flex-col gap-5 font-semibold" onSubmit={handleSubmit}>
      <FormInput
        name="name"
        placeholder="Type your project name"
        label="Project Name"
      />
      <p className="flex flex-col gap-3">
        <label htmlFor="textarea">Description</label>
        <Textarea
          id="textarea"
          name="description"
          placeholder="Type your description here."
        />
      </p>
      <p className="flex flex-col gap-3">
        <label htmlFor="textarea">Department</label>
        <SelectTeam
          title="Department"
          name="teams"
          data={data.allTeams}
          onAdd={handleAddTeam}
        />
      </p>
      <div className="flex gap-3">
        {value.map((item, i) => {
          return (
            <div className="bg-black text-white px-3 py-1 rounded-md flex gap-3">
              <div className="">{item.name}</div>
              <div
                onClick={() => handleRemoveItem(i)}
                className="text-red-400 cursor-pointer"
              >
                x
              </div>
            </div>
          );
        })}
      </div>
      <Button disabled={isPending}>
        {isPending ? <Spinner className="size-3" /> : "Save"}
      </Button>
      {projectError && (
        <Error>Something went wrong, Please try again later.</Error>
      )}
    </form>
  );
}
