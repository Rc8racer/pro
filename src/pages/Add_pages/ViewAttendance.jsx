import AttendanceCalendar from "../../components/AttendanceCalendar.jsx";
import Breadcrumb from "../../components/Breadcrumb.jsx";
import { events } from "../../constants/mock.js";


const ViewAttendance = () => {
    return (
        <div className="p-2">
            <Breadcrumb
                items={[
                    { label: "Employee Attendance" },
                    { label: "View Attendance", active: true },
                ]}
            />
            <div className="space-y-2">
                {/* Employee selector (dynamic) */}
                <select className="border rounded px-3 py-2">
                    <option>John Doe</option>
                    <option>Jane Smith</option>
                </select>

                <AttendanceCalendar events={events} />
            </div>
        </div>
    );
};

export default ViewAttendance;