import {
    useEffect,
    useState,
} from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    getDepartmentUrgentComplaints,
    updateComplaintStatus,
    markComplaintSolved,
} from "../../services/firestoreComplaintService";

export default function AdminUrgentComplaints() {
    const [complaints, setComplaints] =
        useState([]);

    const admin =
        JSON.parse(
            localStorage.getItem(
                "adminData"
            )
        );

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints =
        async () => {
            const data =
                await getDepartmentUrgentComplaints(
                    admin.department
                );

            setComplaints(data);
        };

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen">

            <AdminSidebar />

            <div className="ml-[280px] p-10 w-full">

                <h1 className="text-4xl font-bold mb-8 text-red-500">
                    Urgent Complaints
                </h1>

                <div className="grid md:grid-cols-2 gap-6">

                    {complaints.map(
                        (
                            complaint
                        ) => (
                            <div
                                key={
                                    complaint.id
                                }
                                className="bg-white rounded-[35px] p-6 shadow border-l-[8px] border-red-500"
                            >

                                {complaint.imageUrl && (
                                    <img
                                        src={
                                            complaint.imageUrl
                                        }
                                        alt=""
                                        className="w-full h-52 rounded-[24px] object-cover mb-4"
                                    />
                                )}

                                <h2 className="text-xl font-bold">
                                    {
                                        complaint.title
                                    }
                                </h2>

                                <p className="text-gray-500 mt-3">
                                    {
                                        complaint.description
                                    }
                                </p>

                                <div className="mt-4 flex gap-3">

                                    <button
                                        onClick={() =>
                                            updateComplaintStatus(
                                                complaint.id,
                                                "Under Review"
                                            )
                                        }
                                        className="bg-blue-500 text-white px-5 py-3 rounded-2xl"
                                    >
                                        Review
                                    </button>

                                    <button
                                        onClick={() =>
                                            markComplaintSolved(
                                                complaint.id
                                            )
                                        }
                                        className="bg-green-500 text-white px-5 py-3 rounded-2xl"
                                    >
                                        Solve
                                    </button>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}