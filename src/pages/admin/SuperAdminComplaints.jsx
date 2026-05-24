import {
    useEffect,
    useState,
} from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    getAllComplaints,
    updateComplaintStatus,
    markComplaintSolved,
} from "../../services/firestoreComplaintService";

export default function SuperAdminComplaints() {
    const [complaints, setComplaints] =
        useState([]);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints =
        async () => {
            const data =
                await getAllComplaints();

            setComplaints(data);
        };

    const handleSolved =
        async (id) => {
            await markComplaintSolved(
                id
            );

            fetchComplaints();
        };

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen">

            <AdminSidebar />

            <div className="ml-[280px] w-full p-10">

                <h1 className="text-4xl font-bold mb-8">
                    All Department
                    Complaints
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
                                className="bg-white rounded-[35px] p-6 shadow"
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

                                <div className="flex justify-between">

                                    <h2 className="font-bold text-xl">
                                        {
                                            complaint.title
                                        }
                                    </h2>

                                    <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm">
                                        {
                                            complaint.status
                                        }
                                    </span>
                                </div>

                                <p className="text-gray-500 mt-3">
                                    {
                                        complaint.description
                                    }
                                </p>

                                <p className="mt-2 font-medium text-primary">
                                    {
                                        complaint.department
                                    }
                                </p>

                                <div className="mt-5 flex gap-3">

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
                                            handleSolved(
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