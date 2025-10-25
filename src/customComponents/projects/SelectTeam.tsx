import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type User } from "@/lib/utils";

type SelectUser = User & {
  id: string;
};

type CustomSelectProps = {
  title: string;
  name: string;
  data: SelectUser[];
  onAdd: ({ name, _id }: { name: string; _id: string }) => void;
};

export default function SelectTeam({
  title,
  name,
  data,
  onAdd,
}: CustomSelectProps) {
  const [value, setValue] = useState("");
  let filteredData = [...data];
  useEffect(() => {
    filteredData.map((item) => {
      item._id === value && onAdd({ name: item.name, _id: item._id });
    });
    setValue("");
  }, [value]);
  return (
    <Select onValueChange={setValue} value={value}>
      <input type="hidden" name={name} value={value} />

      <SelectTrigger className="w-full">
        <SelectValue placeholder={title} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>{title}</SelectLabel>
          {data?.map((item: { name: string; id: string; _id: string }) => {
            return (
              <SelectItem key={item.id} value={item.id || item._id}>
                {item.name}
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
