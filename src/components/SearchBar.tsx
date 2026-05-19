interface SearchBarProps {
  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>
}

function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search by name or email"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-black mb-6 w-full"
    />
  )
}

export default SearchBar