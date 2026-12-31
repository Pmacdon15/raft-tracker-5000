'use server'
import { addRaftToWaterDB, removeRaftFromWater } from "@/lib/utils/db";
import { requireRole } from "@/lib/utils/auth-guard";
import { schemaAddRaft, schemaRemoveRaft } from "@/lib/utils/zod/schmeas";


export async function addRaftToWater(formData: FormData) {
    const email = await requireRole("employee");

    const validatedFields = schemaAddRaft.safeParse({
        guestName: formData.get("guest-name"),
        raftType: formData.get("raft-type"),
        unitNumber: Number(formData.get("unit-number")),
    });

    if (!validatedFields.success) throw new Error("Invalid form data");

    try {
        const [result] = await addRaftToWaterDB(validatedFields.data, email)            
        
        if (!result) throw new Error('Failed to add raft to water');
        
        return result;
    } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : String(e);
        throw new Error(errorMessage);
    }
}

export async function addRemoveRaftFromWater(raftOnWaterId: number) {
    const email = await requireRole("employee");

    const validatedFields = schemaRemoveRaft.safeParse({ raftOnWaterId: raftOnWaterId });

    if (!validatedFields.success) throw new Error("Invalid data");

    try {
        const [result] = await removeRaftFromWater(validatedFields.data.raftOnWaterId, email)

        if (!result) throw new Error('Failed to mark raft as arrived');
        return result;
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        throw new Error(errorMessage);
    }
}