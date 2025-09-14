import React from "react";
import ProductCard from "../../components/ProductCard";
const products = [
  {
    id: 1,
    name: "Laptop Dell XPS 13",
    price: 35000000,
    description: "Máy tính Dell",
  },
  {
    id: 2,
    name: "Iphone 14 Pro",
    price: 30000000,
    description: "Điện thoại Iphone 14 Pro",
  },
  {
    id: 3,
    name: "Samsung Galaxy S22",
    price: 25000000,
    description: "Điện thoại Samsung Galaxy S22",
  },
];
export default function ProductList() {
  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
