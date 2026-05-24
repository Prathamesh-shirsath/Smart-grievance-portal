import AdminSidebar from "../../components/admin/AdminSidebar";

export default function SuperAdminSettings() {
    return (
        <div className="flex">

            <AdminSidebar />

            <div className="ml-[280px] p-10 w-full">

                <h1 className="text-4xl font-bold">
                    Settings
                </h1>

            </div>
        </div>
    );
}