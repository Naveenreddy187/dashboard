const TaskFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <input
        type="text"
        placeholder="Search Tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className="border p-3 rounded-lg flex-1"
      />

      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
        className="border p-3 rounded-lg"
      >
        <option value="All">
          All
        </option>

        <option value="Pending">
          Pending
        </option>

        <option value="Completed">
          Completed
        </option>
      </select>
    </div>
  );
};

export default TaskFilter;