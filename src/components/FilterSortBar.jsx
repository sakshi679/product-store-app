function FilterSortBar({ onFilter, onSort }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      {/* Filter */}
      <label>Filter by Category: </label>
      <select onChange={(e) => onFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="smartphones">Smartphones</option>
        <option value="laptops">Laptops</option>
        <option value="fragrances">Fragrances</option>
        <option value="skincare">Skincare</option>
        <option value="groceries">Groceries</option>
      </select>

      {/* Sort */}
      <label style={{ marginLeft: "20px" }}>Sort by Price: </label>
      <select onChange={(e) => onSort(e.target.value)}>
        <option value="">None</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
    </div>
  );
}

export default FilterSortBar;
