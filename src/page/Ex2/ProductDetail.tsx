import React from "react";
import { Link, useParams } from "react-router-dom";
const products = [
  {
    id: 1,
    name: "Laptop Dell XPS 13",
    price: "35,000,000 VND",
    description: "Máy tính Dell",
  },
  {
    id: 2,
    name: "Iphone 14 Pro",
    price: "30,000,000 VND",
    description: "Điện thoại Iphone 14 Pro",
  },
  {
    id: 3,
    name: "Samsung Galaxy S22",
    price: "25,000,000 VND",
    description: "Điện thoại Samsung Galaxy S22",
  },
];
export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <p>Sản phẩm không tồn tại.</p>;
  }
  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <h3>{product.name}</h3>
      <p>Giá: {product.price} VND</p>
      <p>{product.description}</p>
      <Link to="/products">Quay lại danh sách sản phẩm</Link>
    </div>
  );
}
