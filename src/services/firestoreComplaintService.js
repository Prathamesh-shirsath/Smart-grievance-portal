import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
  getDoc,
  deleteDoc,
  Timestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebaseConfig";

// =======================
// SUBMIT COMPLAINT
// =======================

export const submitComplaint =
  async (data) => {
    try {
      await addDoc(
        collection(
          db,
          "complaints"
        ),
        {
          ...data,

          status:
            "Pending",

          createdAt:
            Timestamp.now(),
        }
      );
    } catch (error) {
      throw error;
    }
  };

// =======================
// GET ALL COMPLAINTS
// (SUPER ADMIN)
// =======================

export const getAllComplaints =
  async () => {
    try {
      const snapshot =
        await getDocs(
          collection(
            db,
            "complaints"
          )
        );

      const complaints =
        snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...doc.data(),
          })
        );

      // Urgent first
      complaints.sort(
        (a, b) => {
          const order =
            {
              Urgent: 1,
              Medium: 2,
              "Not Urgent":
                3,
            };

          return (
            order[
              a.priority
            ] -
            order[
              b.priority
            ]
          );
        }
      );

      return complaints;
    } catch (error) {
      throw error;
    }
  };

// =======================
// GET DEPARTMENT
// COMPLAINTS
// (SUB ADMIN)
// =======================

export const getDepartmentComplaints =
  async (
    department
  ) => {
    try {
      const q = query(
        collection(
          db,
          "complaints"
        ),
        where(
          "department",
          "==",
          department
        )
      );

      const snapshot =
        await getDocs(
          q
        );

      return snapshot.docs.map(
        (doc) => ({
          id: doc.id,
          ...doc.data(),
        })
      );
    } catch (error) {
      throw error;
    }
  };

// =======================
// UPDATE STATUS
// =======================

export const updateComplaintStatus =
  async (
    id,
    status
  ) => {
    try {
      const complaintRef =
        doc(
          db,
          "complaints",
          id
        );

      await updateDoc(
        complaintRef,
        {
          status,
        }
      );
    } catch (error) {
      throw error;
    }
  };

// =======================
// MARK SOLVED
// =======================





export const markComplaintSolved =
    async (
        id,
        remark
    ) => {
        try {
            const complaintRef =
                doc(
                    db,
                    "complaints",
                    id
                );

            await updateDoc(
                complaintRef,
                {
                    status:
                        "Solved",

                    adminRemark:
                        remark,

                    solvedAt:
                        Timestamp.now(),
                }
            );

            console.log(
                "Solved Successfully"
            );

            return true;
        } catch (error) {
            console.error(
                "Solve Error:",
                error
            );

            throw error;
        }
    };

// =======================
// TRACK TICKET
// =======================

export const trackComplaint =
  async (
    ticketId
  ) => {
    try {
      const q = query(
        collection(
          db,
          "complaints"
        ),
        where(
          "ticketId",
          "==",
          ticketId
        )
      );

      const snapshot =
        await getDocs(
          q
        );

      if (
        snapshot.empty
      ) {
        return null;
      }

      return {
        id:
          snapshot.docs[0]
            .id,
        ...snapshot.docs[0].data(),
      };
    } catch (error) {
      throw error;
    }
  };

// =======================
// RECENT COMPLAINTS
// (HOME PAGE)
// =======================

export const getRecentComplaints =
  async () => {
    try {
      const snapshot =
        await getDocs(
          collection(
            db,
            "complaints"
          )
        );

      return snapshot.docs
        .map(
          (doc) => ({
            id: doc.id,
            ...doc.data(),
          })
        )
        .sort(
          (a, b) =>
            b.createdAt?.seconds -
            a.createdAt
              ?.seconds
        )
        .slice(0, 8);
    } catch (error) {
      throw error;
    }
  };

// =======================
// AUTO DELETE
// SOLVED AFTER 5 DAYS
// =======================

export const deleteOldSolvedComplaints =
  async () => {
    try {
      const snapshot =
        await getDocs(
          collection(
            db,
            "complaints"
          )
        );

      const now =
        new Date();

      snapshot.forEach(
        async (
          complaint
        ) => {
          const data =
            complaint.data();

          if (
            data.status ===
              "Solved" &&
            data.solvedAt
          ) {
            const solvedDate =
              data.solvedAt.toDate();

            const diffDays =
              (
                now -
                solvedDate
              ) /
              (1000 *
                60 *
                60 *
                24);

            if (
              diffDays >=
              5
            ) {
              await deleteDoc(
                doc(
                  db,
                  "complaints",
                  complaint.id
                )
              );
            }
          }
        }
      );
    } catch (error) {
      console.log(error);
    }
  };

// =======================
// DELETE COMPLAINT
// =======================

export const deleteComplaint =
  async (id) => {
    try {
      await deleteDoc(
        doc(
          db,
          "complaints",
          id
        )
      );
    } catch (error) {
      throw error;
    }
  };


export const getComplaintByTicket =
    trackComplaint;



// =======================
// SUB ADMIN
// Department complaints
// =======================

export const getComplaintsByDepartment =
    async (
        department
    ) => {
        try {
            const q = query(
                collection(
                    db,
                    "complaints"
                ),
                where(
                    "department",
                    "==",
                    department
                )
            );

            const snapshot =
                await getDocs(
                    q
                );

            return snapshot.docs.map(
                (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })
            );
        } catch (error) {
            throw error;
        }
    };

// =======================
// RESOLVED
// =======================

export const getResolvedComplaints =
    async () => {
        try {
            const q = query(
                collection(
                    db,
                    "complaints"
                ),
                where(
                    "status",
                    "==",
                    "Solved"
                )
            );

            const snapshot =
                await getDocs(
                    q
                );

            return snapshot.docs.map(
                (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })
            );
        } catch (error) {
            throw error;
        }
    };



// =======================
// URGENT COMPLAINTS
// SUPER ADMIN
// =======================

export const getUrgentComplaints =
    async () => {
        try {
            const q = query(
                collection(
                    db,
                    "complaints"
                ),
                where(
                    "priority",
                    "==",
                    "Urgent"
                )
            );

            const snapshot =
                await getDocs(
                    q
                );

            return snapshot.docs.map(
                (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })
            );
        } catch (error) {
            throw error;
        }
    };

// =======================
// URGENT COMPLAINTS
// DEPARTMENT WISE
// =======================

export const getDepartmentUrgentComplaints =
    async (
        department
    ) => {
        try {
            const q = query(
                collection(
                    db,
                    "complaints"
                ),
                where(
                    "department",
                    "==",
                    department
                ),
                where(
                    "priority",
                    "==",
                    "Urgent"
                )
            );

            const snapshot =
                await getDocs(
                    q
                );

            return snapshot.docs.map(
                (doc) => ({
                    id: doc.id,
                    ...doc.data(),
                })
            );
        } catch (error) {
            throw error;
        }
    };