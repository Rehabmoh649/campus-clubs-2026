import "server-only";

import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { users, type Role } from "@/lib/users";

export interface SessionUser {
    id: string;
    name: string;
    role: Role;
}

export const COOKIE_NAME = "council_session";
export const SESSION_DURATION = 60 * 60 * 24 * 7;

const ALG = "HS256";

function getSecret(): Uint8Array {
    const secret = process.env.SESSION_SECRET;

    if (!secret || secret.length < 32) {
        throw new Error(
            "SESSION_SECRET is missing or shorter than 32 characters. Set it in .env.local."
        );
    }

    return new TextEncoder().encode(secret);
}

/** Creates a signed token containing the user's id. Used at login. */
export async function createSessionToken(userId: string): Promise<string> {
    return new SignJWT({})
        .setProtectedHeader({ alg: ALG })
        .setSubject(userId)
        .setIssuedAt()
        .setExpirationTime(`${SESSION_DURATION}s`)
        .sign(getSecret());
}

export async function getSession(): Promise<SessionUser | null> {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) return null;

    let userId: string;

    try {
        // Rejects bad signatures, expired tokens, and any algorithm other than HS256.
        const { payload } = await jwtVerify(token, getSecret(), {
            algorithms: [ALG],
        });

        if (!payload.sub) return null;
        userId = payload.sub;
    } catch {
        return null;
    }

    const user = users.find((u) => u.id === userId);

    if (!user) return null;

    return {
        id: user.id,
        name: user.name,
        role: user.role,
    };
}

export function isCouncilMember(
    session: SessionUser | null
): boolean {
    return Boolean(
        session &&
        (session.role === "member" || session.role === "admin")
    );
}