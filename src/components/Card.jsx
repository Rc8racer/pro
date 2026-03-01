const Card = ({ title, value, icon, color }) => {
  return (
    <div className="rounded-lg shadow p-4 flex flex-col gap-5"
    style={{ backgroundColor: `${color}`, color: color }}>
      <div className="flex items-center justify-between gap-5">
        <div className="text-white uppercase font-bold text-sm">
          {title}
        </div>
        <div
          className="rounded-full p-3 w-[3rem] h-[3rem] flex items-center justify-center"
          style={{ backgroundColor: "#fff", color: color }} // Light bg + solid icon/text
        >
          {icon}
        </div>
      </div>
      <div className="text-white text-4xl font-bold">
        {value}
      </div>
    </div>
  );
};

export default Card;