import UserDetails from "@/customComponents/main/UserDetails";
import { getUser } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
import { useParams } from "react-router-dom";

export default function User() {
  const { id } = useParams();
  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUser(id),
  });
  if (isLoading) {
    return <Spinner className="size-8" />;
  }
  if (error || user === null) {
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  return <UserDetails data={user} />;
}
