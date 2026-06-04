
"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
export async function logoutAction() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token");
    if(!token) return {success : false , error : "No token found"};
    console.log("Token to be deleted:", token.value);
    cookieStore.delete("token");
    redirect("/login");
}