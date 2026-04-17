import React, { useState } from "react";

function CouponForm({ addCoupon }) {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");
  const [expiry, setExpiry] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!code || !discount || !expiry) {
      setError("All fields are required");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    if (expiry < today) {
      setError("Expiry date must be in future");
      return;
    }

    addCoupon({ code, discount, expiry });
    setCode("");
    setDiscount("");
    setExpiry("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Coupon</h3>

      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Coupon Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <input
        type="number"
        placeholder="Discount"
        value={discount}
        onChange={(e) => setDiscount(e.target.value)}
      />

      <input
        type="date"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default CouponForm;