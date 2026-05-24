import { useState } from "react";
import toast from "react-hot-toast";

import { createAdmin } from "../../services/adminService";

export default function AddAdminModal({
    onClose,
}) {
    const [loading, setLoading] =
        useState(false);

    const [formData, setFormData] =
        useState({
            email: "",
            password: "",
            role:
                "sub_admin",
            department: "",
        });

    const departments = [
        "CSE",
        "AIDS",
        "VLSI",
        "ACT",
        "ECE",
        "Electrical",
        "Mechanical",
        "Library",
        "Sport",
        "Canteen",
        "Boys Hostel",
        "Girls Hostel",
    ];

    const handleChange = (
        e
    ) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    const handleSubmit =
        async (e) => {
            e.preventDefault();

            try {
                setLoading(true);

                await createAdmin(
                    formData
                );

                toast.success(
                    "Admin Created"
                );

                onClose();
            } catch (error) {
                console.error(
                    error
                );

                toast.error(
                    error.message
                );
            } finally {
                setLoading(false);
            }
        };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">

            <div className="bg-white rounded-[35px] p-8 max-w-lg w-full">

                <h2 className="text-3xl font-bold mb-6">
                    Create Admin
                </h2>

                <form
                    onSubmit={handleSubmit}
                    autoComplete="off"
                    className="space-y-5"
                >

                    <input
                        type="email"
                        name="create-admin-email"
                        autoComplete="new-password"
                        placeholder="Admin Email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full border p-4 rounded-2xl"
                        required
                    />

                    <input
                        type="password"
                        name="create-admin-password"
                        autoComplete="new-password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border p-4 rounded-2xl"
                        required
                    />

                    <select
                        name="role"
                        value={
                            formData.role
                        }
                        onChange={
                            handleChange
                        }
                        className="w-full border p-4 rounded-2xl"
                    >
                        <option value="sub_admin">
                            Sub Admin
                        </option>

                        <option value="super_admin">
                            Super Admin
                        </option>
                    </select>

                    {formData.role ===
                        "sub_admin" && (
                            <select
                                name="department"
                                value={
                                    formData.department
                                }
                                onChange={
                                    handleChange
                                }
                                className="w-full border p-4 rounded-2xl"
                                required
                            >
                                <option value="">
                                    Select Department
                                </option>

                                {departments.map(
                                    (
                                        dept
                                    ) => (
                                        <option
                                            key={
                                                dept
                                            }
                                            value={
                                                dept
                                            }
                                        >
                                            {dept}
                                        </option>
                                    )
                                )}
                            </select>
                        )}

                    <div className="flex gap-3">

                        <button
                            type="button"
                            onClick={
                                onClose
                            }
                            className="flex-1 border py-4 rounded-2xl"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={
                                loading
                            }
                            className="flex-1 bg-primary text-white py-4 rounded-2xl"
                        >
                            {loading
                                ? "Creating..."
                                : "Create Admin"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}