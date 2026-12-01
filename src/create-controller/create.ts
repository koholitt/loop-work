"use server";
import { db } from "../prisma/db";

export async function getData(formData: FormData) {
  const newUser = await db.orm.public.User.create({
    name: String(formData.get("name")).trim(),
    lastName: "test",
    email: "emailTest@example.com",
  });

  return newUser;
}
