import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";

import { type User } from "@/lib/utils";

export default function TableData({ data }: { data: User[] }) {
  const navigate = useNavigate();

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="max-sm:text-center">Name</TableHead>
          <TableHead className="max-sm:hidden">Email</TableHead>
          <TableHead className={`max-sm:hidden`}>Department</TableHead>
          <TableHead className="max-sm:hidden">Job Title</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data?.map((user: User) => (
          <TableRow
            key={user._id}
            onClick={() => navigate(`/users/${user._id}`)}
            className="cursor-pointer"
          >
            <TableCell className="font-medium">{user.name}</TableCell>

            <TableCell className="font-medium max-sm:hidden">
              {user.email}
            </TableCell>
            <TableCell className="max-sm:hidden">{user.team?.name}</TableCell>
            <TableCell className="font-medium max-sm:hidden">
              {user.titleJop}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
