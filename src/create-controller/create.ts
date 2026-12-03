"use server";
import { db } from "../prisma/db";

export async function getData(formData: FormData) {
  const newUser = await db.orm.public.Role.create({
    name: String(formData.get("name")).trim(),
    description: String(formData.get("description")).trim(),
  });
}
