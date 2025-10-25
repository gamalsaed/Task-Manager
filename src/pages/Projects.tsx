import { EmptyPlace } from "@/customComponents/main/EmptyProject.tsx";
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "@/lib/utils";
import { Link } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
export default function Projects() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });

  if (isLoading) {
    return <Spinner className="size-8" />;
  }

  if (error || data === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }
  console.log(data.projects);
  if (data.projects.length === 0) {
    return (
      <EmptyPlace
        description="You haven't created any projects yet. Get started by creating
          your first project."
        title="No Projects Yet"
        buttonContent="Create Project"
        link="new"
      />
    );
  }

  return (
    <div className="flex w-full max-md:flex-wrap gap-2 flex-wrap">
      {data.projects.map((project: any) => {
        return (
          <Link
            className="flex flex-col flex-1/3 max-sm:flex-1/1 border-gray-100 px-3 w-full py-3 gap-5 bg-black text-white rounded-md font-bold"
            to={project._id}
            key={project._id}
          >
            <p className="text-3xl  tracking-widest text-center">
              {project.name}
            </p>
            <p className="text-start">Tasks: {project.tasks.length}</p>
            <p className="text-start">Teams: {project.teams.length}</p>
          </Link>
        );
      })}
    </div>
  );
}
