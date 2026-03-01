import Breadcrumb from "../components/Breadcrumb.jsx";
import ConfigurableList from "../components/ConfigurableList.jsx";
import { employeeAttendanceConfig, employeeAttendanceData } from "../constants/mock.js";
import { useEffect, useState } from "react";

const EmployeeAttendance = () => {
  const [attendance, setAttendance] = useState([]);
  // const [loading, setLoading] = useState(true);

  useEffect(() => {
    // const fetchProducts = async () => {
    //   try {
    //     const res = await api.get("/attendances", {
    //       headers: {
    //         Authorization: `Bearer ${token}`,
    //       },
    //     });
    //     const formatted = convertAttendance(res.data);
    //     setAttendance(formatted);
    //   } catch (err) {
    //     console.error("Error fetching attendance:", err);
    //   } finally {
    //     // setLoading(false);
    //   }
    // };
    //
    // fetchProducts();
    setAttendance(employeeAttendanceData);
  }, []);

  return (
    <div>
      <Breadcrumb
        items={[
          { label: "Employee Attendance" },
        ]}
      />
      <ConfigurableList data={attendance} config={employeeAttendanceConfig} />
    </div>
  );
};

export default EmployeeAttendance;
