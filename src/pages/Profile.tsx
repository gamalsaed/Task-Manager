import UserDetails from "@/customComponents/main/UserDetails";
import { useQuery } from "@tanstack/react-query";
import { getCookie } from "@/lib/utils";
import { jwtDecode } from "jwt-decode";
import { getUser } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import Error from "@/customComponents/main/Error";
type Token = {
  id: string;
  iat: string;
  role: string;
};
export default function Profile() {
  const token = getCookie("token") as string;
  const decodedHeader = jwtDecode<Token>(token);
  const {
    data: user,
    isLoading,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ["user", decodedHeader.id],
    queryFn: () => getUser(decodedHeader.id),
  });
  if (isLoading) {
    return <Spinner className="size-8" />;
  }
  if (error || `${user}`.includes("404") || !isSuccess) {
    console.log("Error");
    return <Error>Unable to access data, Please try again later.</Error>;
  }

  return <UserDetails data={user} />;
}
