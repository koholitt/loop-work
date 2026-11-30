import { db } from "../prisma/db";

const User = await db.orm.public.User.create({
  email: "emailTest@example.com",
  name: "test user",
  lastName: "user",
});
