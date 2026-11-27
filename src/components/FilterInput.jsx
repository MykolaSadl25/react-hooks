function FilterInput({ filter }) {
  return (
    <div className="filter-container">
      <input
        className="filter-input"
        type="text"
        name="name"
        onChange={(evt) => filter(evt.target.value)}
        placeholder="Search contacts..."
      />
    </div>
  );
}

export default FilterInput;