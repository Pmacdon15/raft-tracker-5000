import { auth } from "@/auth";
import { neon } from "@neondatabase/serverless";

type Role = "employee" | "admin";

/**
 * Returns the signed-in user's email when that user currently holds the given
 * role in the database, otherwise null. Roles are read from the database (not
 * the JWT) so that a revoked role takes effect right away.
 */
export async function getEmailWithRole(role: Role): Promise<string | null> {
    const session = await auth();
    const email = session?.user?.email;
    if (!email) return null;

    const sql = neon(`${process.env.DATABASE_URL}`);
    const [user] = await sql`
        SELECT employee, admin FROM users WHERE email = ${email} LIMIT 1;
    `;
    if (!user) return null;

    const hasRole = role === "admin" ? user.admin === true : user.employee === true;
    return hasRole ? email : null;
}

export async function requireRole(role: Role): Promise<string> {
    const email = await getEmailWithRole(role);
    if (!email) throw new Error("Unauthorized");
    return email;
}
