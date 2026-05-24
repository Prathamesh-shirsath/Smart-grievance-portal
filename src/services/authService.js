import {
  doc,
  getDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export const loginAdmin =
  async (
    email,
    password
  ) => {
    try {
      const adminRef =
        doc(
          db,
          "admins",
          email
        );

      const adminSnap =
        await getDoc(
          adminRef
        );

      if (
        !adminSnap.exists()
      ) {
        throw new Error(
          "Admin not found"
        );
      }

      const adminData =
        adminSnap.data();

      // Password check
      if (
        adminData.password !==
        password
      ) {
        throw new Error(
          "Wrong password"
        );
      }

      return adminData;
    } catch (error) {
      console.error(
        error
      );

      throw error;
    }
  };