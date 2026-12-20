export type ResultSet = { columns: string[]; rows: (string | number | null)[][]; truncated: boolean };
export type QueryResponse = { type: "result"; results: ResultSet[]; error?: string };
type Message = QueryResponse | { type: "ready" } | { type: "failed" };

const LOAD_TIMEOUT = 30_000;
const QUERY_TIMEOUT = 5_000;

let worker: Worker | undefined;
let ready: Promise<void> | undefined;

/** Throws the database away. The next query loads a fresh copy. */
export function resetDatabase() {
  worker?.terminate();
  worker = undefined;
  ready = undefined;
}

function waitFor<T extends Message["type"]>(w: Worker, type: T, ms: number, timeoutMessage: string) {
  return new Promise<Extract<Message, { type: T }>>((resolve, reject) => {
    const finish = () => {
      clearTimeout(timer);
      w.removeEventListener("message", onMessage);
      w.removeEventListener("error", onError);
    };
    const fail = (message: string) => {
      finish();
      resetDatabase();
      reject(new Error(message));
    };
    const onMessage = (e: MessageEvent<Message>) => {
      if (e.data.type === "failed") return onError();
      if (e.data.type !== type) return;
      finish();
      resolve(e.data as Extract<Message, { type: T }>);
    };
    const onError = () => fail("The database couldn't load. Check your connection and try again.");
    const timer = setTimeout(() => fail(timeoutMessage), ms);
    w.addEventListener("message", onMessage);
    w.addEventListener("error", onError);
  });
}

/** Downloads and starts the database the first time it's needed. */
export function loadDatabase(): Promise<void> {
  if (!ready) {
    worker = new Worker(new URL("./sql.worker.ts", import.meta.url), { type: "module" });
    ready = waitFor(worker, "ready", LOAD_TIMEOUT, "The database took too long to load. Please try again.").then(
      () => undefined,
    );
  }
  return ready;
}

export async function runQuery(sql: string): Promise<QueryResponse> {
  await loadDatabase();
  const response = waitFor(
    worker!,
    "result",
    QUERY_TIMEOUT,
    "That query took more than 5 seconds, so I stopped it and reset the database.",
  );
  worker!.postMessage(sql);
  return response;
}
