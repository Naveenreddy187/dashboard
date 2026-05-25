const ProductivitySummary = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-4">
        Productivity Summary
      </h2>

      <div className="space-y-4">
        <div>
          <p className="text-gray-500">
            Weekly Productivity
          </p>

          <div className="w-full bg-gray-200 h-3 rounded-full mt-2">
            <div className="bg-blue-600 h-3 rounded-full w-[75%]"></div>
          </div>
        </div>

        <div>
          <p className="text-gray-500">
            Focus Hours
          </p>

          <h3 className="text-3xl font-bold mt-2">
            32 hrs
          </h3>
        </div>
      </div>
    </div>
  );
};

export default ProductivitySummary;