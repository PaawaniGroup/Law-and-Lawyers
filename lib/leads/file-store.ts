import { mkdir, readFile, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import type { LeadInput, LeadRow, LeadStatus, LeadStore } from "./types";

/**
 * Development-only store: a JSON file in ./.data (git-ignored). It exists so the form and the admin page can be
 * tried locally with no database. It is never used in production, where a serverless host has no durable disk.
 */
export function fileStore(file = path.join(process.cwd(), ".data", "enquiries.json")): LeadStore {
  const read = async (): Promise<LeadRow[]> => {
    try {
      return JSON.parse(await readFile(file, "utf8")) as LeadRow[];
    } catch {
      return [];
    }
  };
  const write = async (rows: LeadRow[]) => {
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, JSON.stringify(rows, null, 2));
  };

  return {
    async insert(l: LeadInput, emailed: boolean) {
      const rows = await read();
      rows.unshift({ ...l, id: randomUUID(), createdAt: new Date().toISOString(), status: "new", emailed });
      await write(rows);
    },
    async list(limit = 200) {
      return (await read()).slice(0, limit);
    },
    async setStatus(id: string, status: LeadStatus) {
      await write((await read()).map((r) => (r.id === id ? { ...r, status } : r)));
    },
    async remove(id: string) {
      await write((await read()).filter((r) => r.id !== id));
    },
  };
}
