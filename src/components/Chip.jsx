const Chip = ({ icon, label, value, percentage }) => {
  return (
    <div className="bg-gray-100 rounded p-3 text-center">
      <div className="text-xl">{icon}</div>
      <div className="text-sm text-gray-600">${value}</div>
      <div className="text-xs text-gray-500">{label}</div>
      <div className="text-xs text-gray-400">{percentage}</div>
    </div>
  );
};

export default Chip;