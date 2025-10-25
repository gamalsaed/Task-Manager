import { Link } from "react-router-dom";

type DepartmentProps = {
  name: string;
  TeamLeader: string;
  members: number;
  id: string;
};

export default function DepartmentCard({
  name,
  TeamLeader,
  members,
  id,
}: DepartmentProps) {
  return (
    <Link
      className="flex flex-col flex-1/3 max-sm:flex-1/1 border-gray-100 px-3 w-full py-3 gap-5 bg-black text-white rounded-md font-bold"
      to={id}
    >
      <p className="text-3xl  tracking-widest">{name}</p>
      <p className="text-start">Members: {members}</p>
      <p className="text-end">Team Leader: {TeamLeader}</p>
    </Link>
  );
}
