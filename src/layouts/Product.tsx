import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function Product() {
  return (
    <div>
       <header style={{ background: "blue", padding: "10px", color: "#fff" }}>
        <nav>
          <Link to="/products" style={{ color: "white", marginRight: "20px", textAlign: "center" }}>
            Trang Chi Tiết Sản Phẩm
          </Link>
        </nav>
      </header>
      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  )
}
