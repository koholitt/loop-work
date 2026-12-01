import { Button } from "@base-ui/react";
import { getData } from "@/src/create-controller/create";

export default function CreateUser() {
  return (
    <form action={getData}>
      <li>name</li>
      <input type="text" name="name" id="name" />
      <Button type="submit">finish</Button>
    </form>
  );
}
