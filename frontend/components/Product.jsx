import React, { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const addProduct = async () => {
    await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: parseFloat(price) })
    });
    setName("");
    setPrice("");
    const updated = await fetch("/api/products").then(res => res.json());
    setProducts(updated);
  };

  return (
    <div>
      <h2>📦 Products</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <button onClick={addProduct}>Add</button>
      <ul>
        {products.map((p, i) => <li key={i}>{p.name} - ₹{p.price}</li>)}
      </ul>
    </div>
  );
}
