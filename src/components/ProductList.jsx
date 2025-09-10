import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import FilterSortBar from "./FilterSortBar";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data.products);
        setFiltered(res.data.products);
      })
      .catch((err) => console.error(err));
  }, []);

  // Handle category filter
  const handleFilter = (category) => {
    if (category === "all") {
      setFiltered(products);
    } else {
      setFiltered(products.filter((p) => p.category === category));
    }
  };

  // Handle sorting
  const handleSort = (order) => {
    let sorted = [...filtered];
    if (order === "low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (order === "high") {
      sorted.sort((a, b) => b.price - a.price);
    }
    setFiltered(sorted);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Product Store</h1>
      <FilterSortBar onFilter={handleFilter} onSort={handleSort} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginTop: "20px" }}>
        {filtered.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px" }}>
            <img src={product.thumbnail} alt={product.title} width="100%" height="150px" style={{ objectFit: "cover" }} />
            <h3>{product.title}</h3>
            <p>₹{product.price}</p>
            <Link to={`/product/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
