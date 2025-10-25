import { useState } from "react";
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
};

export function CustomSelect({ title, name, data }: CustomSelectProps) {
  const [value, setValue] = useState("");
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
