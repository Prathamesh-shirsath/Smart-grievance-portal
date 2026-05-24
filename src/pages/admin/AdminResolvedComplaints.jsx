import {
    useEffect,
    useState,
} from "react";

import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    getResolvedComplaints,
} from "../../services/firestoreComplaintService";

export default function AdminResolvedComplaints() {
    const [complaints, setComplaints] =
        useState([]);

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints =
        async () => {
            const data =
                await getResolvedComplaints();

            setComplaints(data);
        };

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen">

            <AdminSidebar />

            <div className="ml-[280px] p-10 w-full">

                <h1 className="text-4xl font-bold mb-8">
                    Resolved Complaints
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

                                    <div>
                                        <h2 className="font-bold text-xl">
                                            {
                                                complaint.title
                                            }
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            Ticket:
                                            {" "}
                                            {
                                                complaint.ticketId
                                            }
                                        </p>
                                    </div>

                                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                                        Solved
                                    </span>
                                </div>

                                <p className="text-gray-500 mt-4">
                                    {
                                        complaint.description
                                    }
                                </p>

                                {complaint.adminRemark && (
                                    <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mt-5">

                                        <h3 className="font-semibold text-green-700">
                                            Admin Remark
                                        </h3>

                                        <p className="text-gray-700 mt-2">
                                            {
                                                complaint.adminRemark
                                            }
                                        </p>
                                    </div>
                                )}
                            </div>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}