import "server-only";
import { db } from "@/lib/db";
import { getMonthRange } from "@/lib/date-utils";
import { summarizeEntries, applyPaidOut } from "@/entities/entry";

export async function getOverviewData(month?: Date) {
    const { startOfMonth, startOfNextMonth } = getMonthRange(month);

    const entries = await db.entry.findMany({
        where: {
            date: { gte: startOfMonth, lt: startOfNextMonth },
            user: { role: { in: ["EMPLOYEE", "OWNER"] } },
        },
        include: {
            user: { select: { id: true, name: true } },
        },
    });

    const totalSummary = summarizeEntries(entries); // for all employees combined for the month

    const entriesByEmployee = new Map<string, { name: string; entries: typeof entries }>();
    for (const entry of entries) {
        const current = entriesByEmployee.get(entry.user.id) ?? { name: entry.user.name, entries: [] };
        current.entries.push(entry);
        entriesByEmployee.set(entry.user.id, current);
    }

    const payouts = await db.envelopePayout.findMany({ where: { month: startOfMonth } });
    const payoutByUserId = new Map(payouts.map((payout) => [payout.userId, payout]));
    const totalPaidOut = payouts.reduce((sum, payout) => sum + payout.amount, 0); // all employees payouts for the month

    const byEmployee = Array.from(entriesByEmployee.entries()).map(([userId, { name, entries }]) => {
        const { total, toReturn } = summarizeEntries(entries);
        const payout = payoutByUserId.get(userId) ?? null;
        return {
            userId,
            ...applyPaidOut({ name, total, toReturn }, payout?.amount ?? 0),
            payout,
        };
    });

    return {
        totalSummary: applyPaidOut(totalSummary, totalPaidOut),
        byEmployee,
        month: startOfMonth,
    };
}

export async function getPayoutAmount(userId: string, month?: Date) {
    const { startOfMonth } = getMonthRange(month);
    const payout = await db.envelopePayout.findUnique({
        where: { userId_month: { userId, month: startOfMonth } },
    });
    return payout?.amount ?? 0;
}

// Envelope money owed to the employee for the month, before payouts are subtracted.
export async function getEnvelopeToReturn(userId: string, month?: Date) {
    const { startOfMonth, startOfNextMonth } = getMonthRange(month);
    const entries = await db.entry.findMany({
        where: { userId, date: { gte: startOfMonth, lt: startOfNextMonth } },
    });
    return summarizeEntries(entries).toReturn;
}

export function getEmployeeEntries(userId: string) {
    const { startOfMonth, startOfNextMonth } = getMonthRange();

    return db.entry.findMany({
        where: {
            userId,
            date: { gte: startOfMonth, lt: startOfNextMonth },
        },
        orderBy: { date: "desc" },
    });
}

export function getAllEmployees() {
    return db.user.findMany({
        where: { role: { in: ["EMPLOYEE", "OWNER"] } },
        select: { id: true, name: true },
        orderBy: { name: "asc" },
    });
}

export function getEmployeeById(userId: string) {
    return db.user.findFirst({
        where: { id: userId, role: { in: ["EMPLOYEE", "OWNER"] } },
        select: { id: true, name: true, role: true },
    });
}