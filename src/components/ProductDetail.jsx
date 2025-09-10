import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get(`https://dummyjson.com/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} width="300px" />
      <p>💵 Price: ₹{product.price}</p>
      <p>📂 Category: {product.category}</p>
      <p>{product.description}</p>
      <Link to="/">⬅️ Back to Products</Link>
    </div>
  );
}

export default ProductDetail;
