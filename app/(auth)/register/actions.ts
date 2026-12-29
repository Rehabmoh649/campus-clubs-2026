"use server";

import { redirect } from "next/navigation";
import { users } from "@/lib/users";

export async function registerAction(formData: FormData) {
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim().toLowerCase();
    const password = String(formData.get("password") ?? "");

    if (!name || !email || password.length < 8) {
        redirect("/register?error=invalid");
    }

    const exists = users.some((u) => u.email.toLowerCase() === email);
    if (exists) {
        redirect("/register?error=exists");
    }

    // TODO: hash the password (e.g. bcrypt.hash(password, 10)) and save the user.

    redirect("/login");
}