export const renderers = {
  status: (value) => {
    const styles = {
      paid: "bg-green-100 text-green-800 border border-green-800",
      unpaid: "bg-red-100 text-red-800 border border-red-800",
      active: "bg-blue-100 text-blue-800 border border-blue-800",
      inactive: "bg-gray-100 text-gray-800 border border-gray-800",
      present: "bg-green-50 text-green-700 border border-green-800",
      absent: "bg-red-50 text-red-700 border border-red-800",
      instock: "bg-green-50 text-green-700",
      outofstock: "bg-red-50 text-red-700"
    };
    // const cls = styles[value.toLowerCase()] || "bg-gray-100 text-gray-800";
    // return <span className={`px-2 py-1 rounded-xl text-xs font-medium ${cls}`}>{value}</span>;
    return <span className={`px-2 py-1 rounded-xl text-xs font-medium`}>{value}</span>;
  },
};