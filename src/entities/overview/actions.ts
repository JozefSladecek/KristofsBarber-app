"use server";

import { db } from "@/lib/db";
import { requireAdminOrOwner } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { getMonthRange } from "@/lib/date-utils";
import { getEnvelopeToReturn } from "./queries";

type ActionResult = { success: true } | { success: false; error: string };

export async function markPayoutPaid(userId: string, month: Date): Promise<ActionResult> {
    const { error: authError } = await requireAdminOrOwner();
    if (authError) return authError;

    const { startOfMonth } = getMonthRange(month);
    // The amount comes from the DB, never from the client. Setting the payout to the full envelope total
    // (instead of incrementing) keeps the action idempotent, so a double click can't pay out twice.
    const amount = await getEnvelopeToReturn(userId, startOfMonth);
    if (amount <= 0) return { success: false, error: "Nie je čo vyplatiť" };

    await db.envelopePayout.upsert({
        where: { userId_month: { userId, month: startOfMonth } },
        create: { userId, month: startOfMonth, amount },
        update: { amount },
    });
    revalidatePath("/entry/overview");
    return { success: true };
}

export async function unmarkPayout(id: string): Promise<ActionResult> {
    const { error: authError } = await requireAdminOrOwner();
    if (authError) return authError;

    await db.envelopePayout.delete({ where: { id } });
    revalidatePath("/entry/overview");
    return { success: true };
}
