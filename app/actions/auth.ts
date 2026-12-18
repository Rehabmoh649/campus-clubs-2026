
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { users } from "@/lib/users";
import { SESSION_DURATION } from "@/lib/auth";

const COOKIE_NAME = "council_session";

export async function loginAction(formData: FormData) {
    const email = String(formData.get("email") ?? "")
        .trim()
        .toLowerCase();

    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
        redirect("/login?error=invalid");
    }

    const user = users.find(
        (u) =>
            u.email.toLowerCase() === email &&
            u.password === password
    );

    if (!user) {
        redirect("/login?error=invalid");
    }

    const cookieStore = await cookies();

    cookieStore.set(COOKIE_NAME, user.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_DURATION,
    });

    redirect("/admin");
}

export async function logoutAction() {
    const cookieStore = await cookies();

    cookieStore.delete(COOKIE_NAME);

    redirect("/login");
}
