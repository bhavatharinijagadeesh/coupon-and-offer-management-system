import React from "react";

function CouponList({ coupons, deleteCoupon }) {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div>
      <h3>Coupon List</h3>

      {coupons.length === 0 ? (
        <p>No Coupons Available</p>
      ) : (
        coupons.map((c) => {
          const isExpired = c.expiry < today;

          return (
            <div key={c.id} className="card">
              <p><b>{c.code}</b></p>
              <p>Discount: {c.discount}</p>
              <p>Expiry: {c.expiry}</p>

              <p className={isExpired ? "expired" : "active"}>
                {isExpired ? "Expired" : "Active"}
              </p>

              <button onClick={() => deleteCoupon(c.id)}>Delete</button>
            </div>
          );
        })
      )}
    </div>
  );
}

export default CouponList;