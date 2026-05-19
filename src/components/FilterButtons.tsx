interface FilterButtonsProps {
  setStatusFilter: React.Dispatch<
    React.SetStateAction<string>
  >
}

function FilterButtons({
  setStatusFilter,
}: FilterButtonsProps) {
  return (
    <div className="flex gap-4 mb-6">
      <button
        onClick={() => setStatusFilter("All")}
        className="border px-4 py-2 rounded-lg"
      >
        All
      </button>

      <button
        onClick={() => setStatusFilter("Active")}
        className="border px-4 py-2 rounded-lg"
      >
        Active
      </button>

      <button
        onClick={() => setStatusFilter("Inactive")}
        className="border px-4 py-2 rounded-lg"
      >
        Inactive
      </button>
    </div>
  )
}

export default FilterButtons