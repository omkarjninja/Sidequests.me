import {
  collection,
  addDoc,
  updateDoc,
  getDocs,
  doc,
  serverTimestamp,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const QUESTS_COLLECTION = "quests";

// ── Types ──────────────────────────────────────────────────────────────────

export interface Quest {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

// ── Helpers ────────────────────────────────────────────────────────────────

/** Converts a raw Firestore document into a typed Quest object. */
function toQuest(id: string, data: Record<string, unknown>): Quest {
  return {
    id,
    title: data.title as string,
    completed: data.completed as boolean,
    createdAt:
      data.createdAt instanceof Timestamp
        ? data.createdAt.toDate()
        : new Date(),
  };
}

// ── Service Functions ──────────────────────────────────────────────────────

/**
 * Fetches all quests from Firestore, ordered by creation date (oldest first).
 * @returns A promise resolving to an array of Quest objects.
 */
export async function fetchQuests(): Promise<Quest[]> {
  const q = query(
    collection(db, QUESTS_COLLECTION),
    orderBy("createdAt", "asc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) =>
    toQuest(docSnap.id, docSnap.data() as Record<string, unknown>)
  );
}

/**
 * Adds a new quest with the given title.
 * @param title - The display title of the quest.
 * @returns A promise resolving to the newly created Quest object.
 */
export async function addQuest(title: string): Promise<Quest> {
  const payload = {
    title: title.trim(),
    completed: false,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, QUESTS_COLLECTION), payload);

  // serverTimestamp() is only resolved on the server, so we use Date.now()
  // locally so the returned object is immediately usable in React state.
  return {
    id: docRef.id,
    title: payload.title,
    completed: payload.completed,
    createdAt: new Date(),
  };
}

/**
 * Toggles the completed status of a quest.
 * @param id        - The Firestore document ID of the quest.
 * @param completed - The CURRENT completed value (will be flipped).
 * @returns A promise that resolves when the update is complete.
 */
export async function toggleQuest(
  id: string,
  completed: boolean
): Promise<void> {
  const docRef = doc(db, QUESTS_COLLECTION, id);
  await updateDoc(docRef, { completed: !completed });
}