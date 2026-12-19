import initSqlJs, { type Database } from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm-browser.wasm?url";
import { tables } from "./schema";
import type { QueryResponse, ResultSet } from "./database";

const MAX_ROWS = 100;

async function load(): Promise<Database> {
  const SQL = await initSqlJs({ locateFile: () => wasmUrl });
  const db = new SQL.Database();
  for (const t of tables) {
    db.run(`CREATE TABLE ${t.name} (${t.columns.map((c) => c.join(" ")).join(", ")})`);
    const insert = db.prepare(`INSERT INTO ${t.name} VALUES (${t.columns.map(() => "?").join(", ")})`);
    for (const row of t.rows) insert.run(row);
    insert.free();
  }
  return db;
}

const ready = load();
ready.then(
  () => postMessage({ type: "ready" }),
  () => postMessage({ type: "failed" }),
);

self.onmessage = async (e: MessageEvent<string>) => {
  const db = await ready;
  const results: ResultSet[] = [];
  let error: string | undefined;
  try {
    for (const statement of db.iterateStatements(e.data)) {
      const columns = statement.getColumnNames();
      const rows: ResultSet["rows"] = [];
      let truncated = false;
      while (statement.step()) {
        // Stop early, so a query that never ends still returns something.
        if (rows.length === MAX_ROWS) {
          truncated = true;
          break;
        }
        rows.push(statement.get().map((v) => (v instanceof Uint8Array ? "[binary]" : v)));
      }
      results.push({ columns, rows, truncated });
    }
  } catch (err) {
    error = err instanceof Error ? err.message : String(err);
  }
  postMessage({ type: "result", results, error } satisfies QueryResponse);
};
