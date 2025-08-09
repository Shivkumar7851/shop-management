import React, { useState, useEffect } from "react";

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    fetch("/api/customers")
      .then(res => res.json())
      .then(data => setCustomers(data));
  }, []);

  const addCustomer = async () => {
    await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone })
    });
    setName("");
    setPhone("");
    const updated = await fetch("/api/customers").then(res => res.json());
    setCustomers(updated);
  };

  return (
    <div>
      <h2>👤 Customers</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
      <button onClick={addCustomer}>Add</button>
      <ul>
        {customers.map((c, i) => <li key={i}>{c.name} - {c.phone}</li>)}
      </ul>
    </div>
  );
}
