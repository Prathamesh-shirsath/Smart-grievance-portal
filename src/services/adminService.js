import {
    doc,
    setDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

export const createAdmin =
    async ({
        email,
        password,
        role,
        department,
    }) => {
        await setDoc(
            doc(
                db,
                "admins",
                email
            ),
            {
                email,
                password,
                role,
                department:
                    role ===
                        "sub_admin"
                        ? department
                        : "",

                createdAt:
                    new Date().toISOString(),
            }
        );
    };