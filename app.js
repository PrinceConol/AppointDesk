import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore, collection, doc, query, where,
  onSnapshot, runTransaction, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { APP_CONFIG } from "./config.js";

const app = initializeApp(APP_CONFIG.firebase);
export const auth = getAuth(app);
export const db = getFirestore(app);

export const signInGoogle = () => signInWithPopup(auth, new GoogleAuthProvider());
export const signOutUser = () => signOut(auth);

export function watchAppointmentsByDate(dateStr, callback) {
  const q = query(collection(db, "appointments"), where("date", "==", dateStr));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    callback(items);
  });
}

export async function bookSlot({ date, time, serviceId, customerName }) {
  const user = auth.currentUser;
  if (!user) throw new Error("Sign in first.");

  const slotId = `${date}_${time.replace(":", "")}`;
  const slotRef = doc(db, "appointments", slotId);

  await runTransaction(db, async (tx) => {
    const existing = await tx.get(slotRef);
    if (existing.exists() && existing.data().status !== "cancelled") {
      throw new Error("That time slot was just booked.");
    }
    tx.set(slotRef, {
      date,
      time,
      serviceId,
      customerUid: user.uid,
      customerEmail: user.email || "",
      customerName: customerName.trim(),
      status: "booked",
      createdAt: serverTimestamp()
    });
  });
}
