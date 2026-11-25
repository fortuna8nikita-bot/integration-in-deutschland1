import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";

export type StoredNote = {
  id: string;
  title: string;
  body: string;
  image: string | null;
};

function asNote(input: unknown): StoredNote {
  if (!input || typeof input !== "object") throw new Error("bad");
  const row = input as Record<string, unknown>;
  const id = typeof row.id === "string" ? row.id : "";
  const title = typeof row.title === "string" ? row.title.slice(0, 200) : "";
  const body = typeof row.body === "string" ? row.body.slice(0, 4000) : "";
  const image = typeof row.image === "string" && row.image.length > 0 && row.image.length < 500_000 ? row.image : null;
  if (!/^[0-9a-f-]{16,40}$/i.test(id)) throw new Error("bad");
  if (!title && !body && !image) throw new Error("empty");
  return { id, title, body, image };
}

export const listNotes = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    return sql<StoredNote>`
      select id, title, body, image
      from notes
      where user_id = ${context.userId}
      order by created_at desc
      limit 30
    `;
  });

export const saveNote = createServerFn({ method: "POST" })
  .validator(asNote)
  .middleware([authMiddleware])
  .handler(async ({ context, data }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`
      insert into notes (id, user_id, title, body, image)
      values (${data.id}, ${context.userId}, ${data.title}, ${data.body}, ${data.image})
      on conflict (id) do update
        set title = excluded.title,
            body = excluded.body,
            image = excluded.image
        where notes.user_id = ${context.userId}
    `;
    return { ok: true };
  });

export const deleteNote = createServerFn({ method: "POST" })
  .validator((id: unknown) => {
    if (typeof id !== "string" || !/^[0-9a-f-]{16,40}$/i.test(id)) throw new Error("bad");
    return id;
  })
  .middleware([authMiddleware])
  .handler(async ({ context, data: id }) => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    await sql`delete from notes where id = ${id} and user_id = ${context.userId}`;
    return { ok: true };
  });
