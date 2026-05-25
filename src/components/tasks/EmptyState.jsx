const EmptyState = () => {
  return (
    <div className="bg-white rounded-2xl shadow p-10 text-center">
      <h2 className="text-2xl font-bold">
        No Tasks Found
      </h2>

      <p className="text-gray-500 mt-2">
        Add your first task to get started.
      </p>
    </div>
  );
};

export default EmptyState;