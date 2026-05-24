import {
    useEffect,
    useState,
} from "react";

import toast from "react-hot-toast";

import AdminSidebar from "../../components/admin/AdminSidebar";

import {
    getComplaintsByDepartment,
    updateComplaintStatus,
    markComplaintSolved,
} from "../../services/firestoreComplaintService";

export default function AdminComplaints() {
    const [complaints, setComplaints] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [remark, setRemark] =
        useState("");

    const [
        selectedComplaint,
        setSelectedComplaint,
    ] = useState(null);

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
            try {
                setLoading(true);

                const data =
                    await getComplaintsByDepartment(
                        admin.department
                    );

                // Hide solved complaints
                setComplaints(
                    data.filter(
                        (
                            complaint
                        ) =>
                            complaint.status !==
                            "Solved"
                    )
                );
            } catch (error) {
                console.error(
                    error
                );

                toast.error(
                    "Failed to load complaints"
                );
            } finally {
                setLoading(false);
            }
        };

    // Review
    const handleReview =
        async (id) => {
            try {
                await updateComplaintStatus(
                    id,
                    "Under Review"
                );

                toast.success(
                    "Marked Under Review"
                );

                fetchComplaints();
            } catch (error) {
                toast.error(
                    "Failed to update status"
                );
            }
        };

    // Solve
    const handleSolved =
        async () => {
            try {
                if (
                    !selectedComplaint
                ) {
                    toast.error(
                        "Complaint not selected"
                    );
                    return;
                }

                if (
                    !remark.trim()
                ) {
                    toast.error(
                        "Please add admin remark"
                    );
                    return;
                }

                await markComplaintSolved(
                    selectedComplaint,
                    remark
                );

                toast.success(
                    "Complaint Solved"
                );

                // Close modal
                setSelectedComplaint(
                    null
                );

                setRemark("");

                // Refresh list
                fetchComplaints();
            } catch (error) {
                console.error(
                    error
                );

                toast.error(
                    "Failed to solve complaint"
                );
            }
        };

    return (
        <div className="flex bg-[#F8FAFC] min-h-screen">

            <AdminSidebar />

            <div className="ml-[280px] w-full p-10">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">

                    <div>
                        <h1 className="text-4xl font-bold">
                            Department Complaints
                        </h1>

                        <p className="text-gray-500 mt-2">
                            {
                                admin.department
                            }{" "}
                            complaints
                        </p>
                    </div>

                    <div className="bg-primary text-white px-6 py-3 rounded-2xl font-semibold shadow">
                        {
                            complaints.length
                        }{" "}
                        Complaints
                    </div>
                </div>

                {/* Loading */}
                {loading ? (
                    <div className="text-center py-20 text-xl">
                        Loading complaints...
                    </div>
                ) : complaints.length ===
                    0 ? (
                    <div className="bg-white rounded-[35px] shadow p-16 text-center">

                        <h2 className="text-3xl font-bold">
                            No complaints found
                        </h2>

                        <p className="text-gray-500 mt-3">
                            No complaints in
                            your department.
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-6">

                        {complaints.map(
                            (
                                complaint
                            ) => (
                                <div
                                    key={
                                        complaint.id
                                    }
                                    className="bg-white rounded-[35px] p-6 shadow hover:shadow-xl transition"
                                >

                                    {/* Image */}
                                    {complaint.imageUrl && (
                                        <img
                                            src={
                                                complaint.imageUrl
                                            }
                                            alt=""
                                            className="w-full h-52 rounded-[24px] object-cover mb-5"
                                        />
                                    )}

                                    {/* Header */}
                                    <div className="flex justify-between items-start gap-4">

                                        <div>
                                            <h2 className="font-bold text-2xl">
                                                {
                                                    complaint.title
                                                }
                                            </h2>

                                            <p className="text-sm text-gray-500 mt-1">
                                                Ticket:{" "}
                                                {
                                                    complaint.ticketId
                                                }
                                            </p>
                                        </div>

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm ${complaint.status ===
                                                    "Under Review"
                                                    ? "bg-blue-100 text-blue-700"
                                                    : "bg-orange-100 text-orange-700"
                                                }`}
                                        >
                                            {
                                                complaint.status
                                            }
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-500 mt-4">
                                        {
                                            complaint.description
                                        }
                                    </p>

                                    {/* Department */}
                                    <p className="text-sm text-gray-400 mt-4">
                                        {
                                            complaint.department
                                        }
                                    </p>

                                    {/* Actions */}
                                    <div className="mt-6 flex gap-3">

                                        <button
                                            onClick={() =>
                                                handleReview(
                                                    complaint.id
                                                )
                                            }
                                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-2xl transition"
                                        >
                                            Review
                                        </button>

                                        <button
                                            onClick={() =>
                                                setSelectedComplaint(
                                                    complaint.id
                                                )
                                            }
                                            className="flex-1 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-2xl transition"
                                        >
                                            Solve
                                        </button>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>

            {/* Solve Modal */}
            {selectedComplaint && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

                    <div className="bg-white p-8 rounded-[35px] w-[500px]">

                        <h2 className="text-2xl font-bold mb-5">
                            Add Resolution Remark
                        </h2>

                        <textarea
                            rows={5}
                            placeholder="Enter admin remark..."
                            value={remark}
                            onChange={(e) =>
                                setRemark(
                                    e.target.value
                                )
                            }
                            className="w-full border rounded-2xl p-4 outline-none"
                        />

                        <div className="flex gap-3 mt-6">

                            <button
                                onClick={() => {
                                    setSelectedComplaint(
                                        null
                                    );

                                    setRemark("");
                                }}
                                className="flex-1 border py-4 rounded-2xl"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={
                                    handleSolved
                                }
                                className="flex-1 bg-green-500 text-white py-4 rounded-2xl"
                            >
                                Mark Solved
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}