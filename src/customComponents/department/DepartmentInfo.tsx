import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery } from "@tanstack/react-query";
import TableData from "../main/Table";
import { type User } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  deleteDepartment,
  getUsers,
  addMemberToDepartment,
  removeMemberFromDepartment,
} from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import Error from "../main/Error";
import { CustomSelect } from "../main/SelectRole";
import { formatCustomDate } from "@/lib/utils";
import type { FormEvent } from "react";
type DepartmentInfoProps = {
  name: string;
  createdAt: string;
  members: User[];
  projects: unknown[];
  teamLeader: {
    name: string;
    _id: string;
  };
  updatedAt: string;
  _id: string;
};
export default function DepartmentInfo({
  name: departmentName,
  createdAt,
  members,
  projects,
  teamLeader,
  updatedAt,
  _id,
}: DepartmentInfoProps) {
  const navigate = useNavigate();

  const {
    isPending,
    mutate,
    error: mutateError,
  } = useMutation({
    mutationFn: deleteDepartment,
    onSuccess: () => {
      toast.success("Department has been Deleted");
      navigate("/departments");
    },
  });

  const { isPending: addMemeberIsPending, mutate: addMemeberMutate } =
    useMutation({
      mutationFn: addMemberToDepartment,
      onSuccess: () => {
        toast.success("Memeber has been Added");
      },
    });
  const { isPending: removeMemeberIsPending, mutate: removeMemeberMutate } =
    useMutation({
      mutationFn: removeMemberFromDepartment,
      onSuccess: () => {
        toast.success("Memeber has been Removed");
      },
    });

  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isLoading) {
    return <Spinner className="size-8" />;
  }

  if (error || data === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  type HnadleSubmitProps = {
    event: FormEvent<HTMLFormElement>;
    mode: string;
  };

  function handleAddMember({ event, mode }: HnadleSubmitProps) {
    type apiAdd = {
      member: string;
      _id: string;
    };
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const data = Object.fromEntries(formData.entries()) as apiAdd;

    if (data.member) {
      if (mode === "add") {
        addMemeberMutate({ userId: data.member, depId: _id });
      } else {
        removeMemeberMutate({ userId: data.member, depId: _id });
        console.log(data.member);
      }
    }
  }

  let filteredData = data.filter(
    (user: User) =>
      user.team?.name !== departmentName &&
      user.role !== "TeamLeader" &&
      user.role !== "Manager"
  );

  filteredData = filteredData.map((user: User) => {
    return { ...user, name: `${user.name} - ${user.titleJop}` };
  });

  return (
    <div className="w-full flex flex-col gap-5">
      <div className="w-full font-bold flex flex-col justify-center items-center gap-3">
        <h1 className="text-3xl">{departmentName}</h1>
        <h1 className="text-2xl">{teamLeader.name}</h1>
      </div>
      <div className="font-semibold flex flex-col gap-4 mt-10">
        <p>Since: {formatCustomDate(createdAt)}</p>
        <p>Mmebers: {members.length}</p>
        <p>Projects Number: {projects.length}</p>
        <p>Last Update: {formatCustomDate(updatedAt)}</p>
      </div>
      <div className="flex justify-between">
        <Link
          to={`edit?TL=${teamLeader._id}&name=${departmentName}`}
          className="w-fit cursor-pointer"
        >
          <Button className="cursor-pointer">Edit</Button>
        </Link>
        <Button
          onClick={() => mutate(_id)}
          className="bg-red-500 cursor-pointer"
        >
          {isPending ? <Spinner className="size-3" /> : "Delete"}
        </Button>
      </div>
      {mutateError && <Error>Failed To Delete this Department</Error>}
      <form
        className="flex gap-5"
        onSubmit={(event) => handleAddMember({ event, mode: "add" })}
      >
        <CustomSelect title="Members" name="member" data={filteredData} />
        <Button>
          {addMemeberIsPending ? <Spinner className="size-3" /> : "Add Member"}
        </Button>
      </form>
      <form
        className="flex gap-5"
        onSubmit={(event) => handleAddMember({ event, mode: "remove" })}
      >
        <CustomSelect title="Members" name="member" data={members} />
        <Button>
          {removeMemeberIsPending ? (
            <Spinner className="size-3" />
          ) : (
            "Remove Member"
          )}
        </Button>
      </form>
      <TableData data={members} />
    </div>
  );
}
