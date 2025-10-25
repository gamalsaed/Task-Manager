import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { type User } from "@/lib/utils";
import { formatCustomDate } from "@/lib/utils";

export default function UserDetails({ data }: { data: { user: User } }) {
  return (
    <div className="w-full flex flex-col gap-10 font-semibold ">
      <div id="name-img" className=" text-center flex flex-col gap-5">
        <h1 className="text-2xl">{data.user.name}</h1>
      </div>
      <div id="info" className="text-[18px]">
        <p>Email: {data.user.email}</p>
        <p>Phone: {data.user.phone}</p>
        <p>Date: {formatCustomDate(data.user.createdAt)}</p>
      </div>
      <div id="progress" className="flex justify-center gap-15 font-bold">
        <div className="flex flex-col items-center justify-center text-[20px]">
          <span>Tasks</span>
          <span>0</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[20px]">
          <span className="text-orange-300">In Progress</span>
          <span>0</span>
        </div>
        <div className="flex flex-col items-center justify-center text-[20px]">
          <span className="text-green-400">Completed</span>
          <span>0</span>
        </div>
      </div>
      <div id="actions" className="flex justify-center gap-5">
        <Link to="/" className="">
          <Button>Change Password</Button>
        </Link>
      </div>
    </div>
  );
}
