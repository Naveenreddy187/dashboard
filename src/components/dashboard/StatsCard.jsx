const StatsCard = ({
  title,
  value,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-gray-500 text-lg">
        {title}
      </h2>

      <p className="text-4xl font-bold mt-4">
        {value}
      </p>
    </div>
  );
};

export default StatsCard;