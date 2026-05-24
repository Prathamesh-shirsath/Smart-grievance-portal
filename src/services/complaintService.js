import {
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export const submitComplaint =
  async (complaintData) => {
    try {
      const docRef = await addDoc(
        collection(db, "complaints"),
        {
          ...complaintData,

          status: "Pending",

          priority: null, // ML later

          confidence: null,

          createdAt:
            serverTimestamp(),
        }
      );

      return docRef.id;
    } catch (error) {
      throw error;
    }
  };