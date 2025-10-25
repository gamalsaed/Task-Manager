import { EmptyPlace } from "@/customComponents/main/EmptyProject";
export default function Tasks() {
  const bool = true;
  if (bool) {
    return (
      <EmptyPlace
        title="No Tasks Yet
"
        description="You haven't created any tasks yet. Get started by creating
          your first Task."
        buttonContent="Create Task"
        link="/"
      />
    );
  }
}
