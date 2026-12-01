import { createClient } from "@/lib/supabase/client";
import type { SavedSentence } from "@/lib/sentence-notebook";

export const notebookChanged = "jp-go-notebook-changed";

async function notebook() {
  const { data, error } = await createClient().auth.getSession();
  if (error || !data.session) throw new Error("Cần đăng nhập để mở sổ câu.");
  const owner = data.session.user.id;
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open("jp-go-sentence-notebook", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("sentences", { keyPath: ["owner", "text"] }).createIndex("owner", "owner");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return { db, owner };
}

export async function saveSentence(sentence: SavedSentence) {
  const { db, owner } = await notebook();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction("sentences", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onabort = () => reject(tx.error);
      tx.objectStore("sentences").put({ ...sentence, owner });
    });
    window.dispatchEvent(new Event(notebookChanged));
  } finally { db.close(); }
}

export async function readNotebook(): Promise<SavedSentence[]> {
  const { db, owner } = await notebook();
  try {
    const entries = await new Promise<SavedSentence[]>((resolve, reject) => {
      const request = db.transaction("sentences").objectStore("sentences").index("owner").getAll(owner);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return entries.sort((a, b) => b.savedAt - a.savedAt);
  } finally { db.close(); }
}
