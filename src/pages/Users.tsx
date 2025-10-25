import { Link } from "react-router-dom";
import SelectInput from "@/customComponents/main/SelectInput.tsx";
import TableData from "@/customComponents/main/Table.tsx";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import { EmptyPlace } from "@/customComponents/main/EmptyProject";
import Error from "@/customComponents/main/Error";
export default function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });
  console.log(data);
  if (isLoading) {
    return (
      <div className="flex justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }
  if (error) {
    return <Error>An Error Occuerd</Error>;
  }
  if (`${data}`.includes("404")) {
    return <Error>An Error Occuerd</Error>;
  }

  if (data.length === 0) {
    return (
      <EmptyPlace
        title="No Users Yet
"
        description="You haven't created any user yet. Create
          your first User."
        buttonContent="Create User"
        link="/users/new-user"
      />
    );
  }

  return (
    <div className="w-full">
      <header className="flex justify-between max-sm:flex-wrap max-sm:justify-center max-sm:items-center max-sm:gap-5">
        <Link to="new-user">
          <Button>Create User</Button>
        </Link>
        <Link to="/">
          <Button variant="outline">Archived</Button>
        </Link>
      </header>
      <main className="w-full my-8">
        <SelectInput />
      </main>
      <TableData data={data} />
    </div>
  );
}
