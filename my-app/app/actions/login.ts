"use server";
import { prisma } from "../../lib/prisma";
import { createToken } from "@/lib/jwt";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcrypt";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { success: false, error: "Invalid credentials" };

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return { success: false, error: "Invalid credentials" };

  const token = createToken(user.id, user.name, user.email);
  const cookieStore = await cookies();
  cookieStore.set("token", token);

  redirect("/products");
}