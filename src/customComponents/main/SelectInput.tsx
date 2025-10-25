import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SelectInput() {
  return (
    <Select>
      <SelectTrigger className="w-full border-black ring-none">
        <SelectValue placeholder="Select Department" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="softwere">Softwere</SelectItem>
          <SelectItem value="technical-support">Technical Support</SelectItem>
          <SelectItem value="hr">Human Resourses</SelectItem>
          <SelectItem value="data">Data</SelectItem>
          <SelectItem value="finantial">Finantial</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
