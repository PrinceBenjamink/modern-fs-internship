"use server";

import { prisma } from "@/lib/prisma";
import {redirect} from "next/navigation";
import bcrypt  from "bcrypt";

export async function signupAction(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const hashedPassword = await bcrypt.hash(password, 10);
  // console.log("Hashed Password:", hashedPassword);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { success: false, error: "Email already in use" };

  const user = await prisma.user.create({
    data: { 
      name, 
      email, 
      password: hashedPassword 
    },
  });
  
  // const output = await prisma.user.findMany();
  // console.log("Output:",output);

  // redirect to login page after successful signup
  redirect("/login");

  return { success: true, userId: user.id };
}


