import Breadcrumb from "../../components/Breadcrumb.jsx";
import Card from "../../components/Card.jsx";
import Table from "../../components/Table.jsx";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from "@mui/icons-material/Delete";
import { attendanceChip, attendanceColumns, attendanceData } from "../../constants/mock.js";
import { useState } from "react";
import { renderers } from "../../constants/config.js";

const userData = {
    name: "John Doe",
    role: "Cashier",
    email: "john.doe@spm.com",
    joinedDate: "Feb 15, 2023",
    phone: "(555) 123-4567",
    alternatePhone: "(555) 123-4568",
    bloodGroup: "O+",
    branch: "NYC",
    profileImage:
        "/sample.jpg",
    active: true,
};

const handleLinkClick = (rowData, field) => {
    console.log("Link Clicked:", field, rowData);
    // maybe navigate: navigate(`/invoice/${rowData.invoiceId}`)
};

const ViewEmployee = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;
    // 🔹 Auto-calc pageInfo for client-side
    const totalPages = Math.ceil(attendanceData.length / pageSize);
    const from = (currentPage - 1) * pageSize + 1;
    const to = Math.min(currentPage * pageSize, attendanceData.length);
    const pageInfo = {
        page: currentPage,
        totalPages,
        from,
        to,
        total: attendanceData.length,
    };
    const tableConfig = {
        actions: {
            enabled: true,
            buttons: [
                {
                    icon: <EditIcon className="icon-size" />,
                    label: "Edit",
                    onClick: (row) => {
                        console.log("Edit row:", row)
                    },
                },
                {
                    icon: <DeleteIcon className="icon-size" />,
                    label: "Delete",
                    onClick: (row) => console.log("Delete row:", row),
                },
            ],
        }
    };
    return (
        <div>
            <Breadcrumb
                items={[
                    { label: "View Employee" },
                ]}
            />
            <div className="flex gap-5">
                <div className="w-80 bg-white shadow-md rounded-xl p-6 relative">
                    {/* Edit icon */}
                    <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">
                        <EditIcon className="icon-size" />
                    </button>

                    {/* Profile image */}
                    <div className="flex justify-center">
                        <img
                            src={userData.profileImage}
                            alt={userData.name}
                            className="w-24 h-24 rounded-full object-cover border"
                        />
                    </div>

                    {/* Name + Active toggle */}
                    <div className="text-center mt-4">
                        <h2 className="text-lg font-semibold flex justify-center items-center gap-2">
                            {userData.name}
                            <span
                                className={`w-3 h-3 rounded-full ${userData.active ? "bg-blue-500" : "bg-gray-300"
                                    }`}
                            />
                        </h2>
                        <p className="text-gray-500">{userData.role}</p>
                        <p className="text-sm text-gray-400">{userData.email}</p>
                    </div>

                    {/* Details */}
                    <div className="mt-4 border-t pt-4 space-y-2 text-sm">
                        <DetailRow label="Joined Date" value={userData.joinedDate} />
                        <DetailRow label="Phone No" value={userData.phone} />
                        <DetailRow label="Alternate No" value={userData.alternatePhone} />
                        <DetailRow label="Blood Group" value={userData.bloodGroup} />
                        <DetailRow label="Branch" value={userData.branch} />
                    </div>
                </div>
                <div className="flex-1 bg-white shadow-md rounded-xl p-6">
                    <div className="flex flex-wrap gap-4 mb-6">
                        {attendanceChip.map((s, idx) => (
                            <div key={idx} className="flex-1 min-w-[220px]">
                                <Card {...s} />
                            </div>
                        ))}
                    </div>
                    <Table
                        columns={attendanceColumns}
                        data={attendanceData.slice(from - 1, to)}
                        renderers={renderers}
                        onLinkClick={handleLinkClick}
                        pageInfo={pageInfo}
                        tableConfig={tableConfig}
                    />
                </div>
            </div>
        </div>
    );
};

function DetailRow({ label, value }) {
    return (
        <div className="flex gap-5">
            <span className="text-gray-500 w-24">{label}:</span>
            <span className="font-medium">{value}</span>
        </div>
    );
}

export default ViewEmployee;