import React from "react";
import { Link } from "react-router-dom";
type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};
export default function ProductCard({ product }: { product: Product }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "15px",
        margin: "10px",
        width: "200px",
      }}
    >
      <h3>{product.name}</h3>
      <p>Giá: {product.price} VND</p>
      <p>{product.description}</p>
      <Link to={`/products/${product.id}`}>Xem chi tiết</Link>
    </div>
  );
}
