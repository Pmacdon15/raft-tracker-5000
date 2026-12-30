'use server'
import { toggleAdminDB, toggleEmployeeDB } from "@/lib/utils/db";
import { requireRole } from "@/lib/utils/auth-guard";
import { schemaUserEmail } from "@/lib/utils/zod/schmeas";

export async function toggleAdmin(email: string) {
    await requireRole("admin");

    const validatedFields = schemaUserEmail.safeParse({ email });
    if (!validatedFields.success) throw new Error("Invalid data");

    try {
        const [result] = await toggleAdminDB(validatedFields.data.email)

        if (!result) throw new Error('Failed to toggle admin status');

        return result;
    } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error(errorMessage);
    }
}

export async function toggleEmployee(email: string) {
    await requireRole("admin");

    const validatedFields = schemaUserEmail.safeParse({ email });
    if (!validatedFields.success) throw new Error("Invalid data");

    try {
        const [result] = await toggleEmployeeDB(validatedFields.data.email)

        if (!result) throw new Error('Failed to toggle employee status');

        return result;
    } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error(errorMessage);
    }
}
