import React from "react";

function Offers() {
  const coupons = JSON.parse(localStorage.getItem("coupons")) || [];
  const today = new Date().toISOString().split("T")[0];

  const active = coupons.filter((c) => c.expiry >= today);
  const expired = coupons.filter((c) => c.expiry < today);

  return (
    <div>
      <h3>Active Offers</h3>

      {active.length === 0 ? (
        <p>No Active Offers</p>
      ) : (
        active.map((c) => (
          <div key={c.id} className="card">
            <p><b>{c.code}</b></p>
            <p>Discount: {c.discount}</p>
            <p>Expiry: {c.expiry}</p>
          </div>
        ))
      )}

      <h3>Expired Offers</h3>

      {expired.length === 0 ? (
        <p>No Expired Offers</p>
      ) : (
        expired.map((c) => (
          <div key={c.id} className="card expired">
            <p><b>{c.code}</b></p>
            <p>Discount: {c.discount}</p>
            <p>Expired on: {c.expiry}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Offers;