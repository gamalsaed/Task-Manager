import { useQuery } from "@tanstack/react-query";
import { getProject } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
import { useParams } from "react-router-dom";
export default function ProjectDetails() {
  const { id } = useParams<string>();

  const { data, isLoading, error } = useQuery({
    queryKey: ["project", id],
    queryFn: () => getProject(id),
  });

  if (isLoading) {
    return <Spinner className="size-8" />;
  }

  if (error || data === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  console.log(data);

  return <div>Details</div>;
}
