// The vision board lives in this browser's IndexedDB: photos are too big for localStorage.
// Nothing here is ever sent to a server.

const DB = "cc-vision", PHOTOS = "photos", BOARD = "board";
let dbp: Promise<IDBDatabase> | null = null;

const open = () =>
  (dbp ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(PHOTOS)) db.createObjectStore(PHOTOS);
      if (!db.objectStoreNames.contains(BOARD)) db.createObjectStore(BOARD);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => { dbp = null; reject(req.error); };
  }));

const tx = async <T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void) => {
  const db = await open();
  return new Promise<T>((resolve, reject) => {
    const t = db.transaction(store, mode);
    const r = fn(t.objectStore(store));
    t.oncomplete = () => resolve(r ? r.result : (undefined as T));
    t.onerror = () => reject(t.error);
    t.onabort = () => reject(t.error);
  });
};

export const putPhoto = (id: string, blob: Blob) => tx(PHOTOS, "readwrite", (s) => s.put(blob, id));
export const getPhoto = (id: string) => tx<Blob | undefined>(PHOTOS, "readonly", (s) => s.get(id));
export const deletePhoto = (id: string) => tx(PHOTOS, "readwrite", (s) => s.delete(id));
export const photoIds = () => tx<IDBValidKey[]>(PHOTOS, "readonly", (s) => s.getAllKeys());
export const saveBoard = (board: unknown) => tx(BOARD, "readwrite", (s) => s.put(board, "current"));
export const loadBoard = <T>() => tx<T | undefined>(BOARD, "readonly", (s) => s.get("current"));

// "Delete my board and photos": removes the whole database.
export const wipe = async () => {
  if (dbp) (await dbp).close();
  dbp = null;
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase(DB);
    req.onsuccess = req.onerror = req.onblocked = () => resolve();
  });
};

export const available = () => typeof indexedDB !== "undefined";
