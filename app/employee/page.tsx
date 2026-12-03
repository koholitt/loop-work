import { Button } from "@base-ui/react";
import { getData } from "@/src/create-controller/create";

export default function CreateUser() {
  return (
    <form action={getData} className="flex flex-col m-5">
      <label>name</label>
      <input
        type="text"
        name="name"
        id="name"
        className="border-2 border-solid border-red-500"
      />

      <label>description</label>
      <input
        type="text"
        name="description"
        id="description"
        className="border-2 border-solid border-red-500"
      />
      <Button
        type="submit"
        className="border-2 border-solid border-blue-500 m-5"
      >
        finish
      </Button>
    </form>
  );
}
