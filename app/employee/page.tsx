import { Button } from "@base-ui/react";
import { getData } from "@/src/create-controller/create";

export default function CreateUser() {
  return (
    <form action={getData} className="flex flex-col">
      <li>name</li>
      <input
        type="text"
        name="name"
        id="name"
        className="border-2 border-solid border-red-500"
      />
      <Button type="submit">finish</Button>
    </form>
  );
}
