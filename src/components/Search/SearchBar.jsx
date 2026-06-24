const SearchBar = ({ search, setSearch, inputRef }) => {
  return (
    <input
      ref={inputRef}
      value={search}
      placeholder="Search Employee"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
};

export default SearchBar;
