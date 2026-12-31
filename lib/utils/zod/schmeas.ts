import z from 'zod'
import { boatOptions } from '../rafts'

const raftTypes = boatOptions.map((option) => option.value) as [string, ...string[]]

export const schemaAddRaft = z.object({
    guestName: z.string().trim().min(1).max(255),
    raftType: z.enum(raftTypes),
    unitNumber: z.number().int().nonnegative(),
})

export const schemaRemoveRaft = z.object({
    raftOnWaterId: z.number().int().positive(),
})

export const schemaUserEmail = z.object({
    email: z.email().max(255),
})
