import DepartmentCard from "@/customComponents/department/DepartmentCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getTeams } from "@/lib/utils";
import Error from "@/customComponents/main/Error";
import { Spinner } from "@/components/ui/spinner";
import { EmptyPlace } from "@/customComponents/main/EmptyProject";
export default function Departments() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });
  if (isLoading) {
    return <Spinner className="size-8" />;
  }

  if (error || data === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  if (data.allTeams?.length === 0) {
    return (
      <EmptyPlace
        description="You haven't created any Department yet. Get started by creating
          your first project."
        title="No Departments Yet"
        buttonContent="Create Department"
        link="/departments/new-department"
      />
    );
  }
  console.log(data.allTeams);
  return (
    <div className="w-full">
      <Link to="new-department">
        <Button className="mb-5">Create Department</Button>
      </Link>
      <div className="flex w-full max-md:flex-wrap gap-2 flex-wrap">
        {data?.allTeams?.map(
          (team: {
            _id: string;
            name: string;
            teamLeader: { name: string };
            members: unknown[];
          }) => {
            return (
              <DepartmentCard
                key={team._id}
                id={team._id}
                name={team.name}
                TeamLeader={team.teamLeader.name}
                members={team.members.length}
              />
            );
          }
        )}
      </div>
    </div>
  );
}
