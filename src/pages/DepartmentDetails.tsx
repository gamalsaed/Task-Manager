import { useQuery } from "@tanstack/react-query";
import { getDepartment } from "@/lib/utils";
import { useParams } from "react-router-dom";
import DepartmentInfo from "@/customComponents/department/DepartmentInfo.tsx";
import Error from "@/customComponents/main/Error";
import { Spinner } from "@/components/ui/spinner";

export default function DepartmentDetails() {
  const { id } = useParams<string>();
  const { data, isLoading, error } = useQuery({
    queryKey: ["department", id],
    queryFn: () => getDepartment(id),
  });


  if (isLoading) {
    return <Spinner className="size-8" />;
  }
  if (error) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  return (
    <div>
      <DepartmentInfo
        name={data.team.name}
        createdAt={data.team.createdAt}
        members={data.team.members}
        projects={data.team.projects}
        teamLeader={data.team.teamLeader}
        updatedAt={data.team.updatedAt}
        _id={data.team._id}
      />
    </div>
  );
}
