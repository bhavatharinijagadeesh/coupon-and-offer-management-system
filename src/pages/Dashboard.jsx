import React, { useState } from "react";
import CouponForm from "../components/CouponForm";
import CouponList from "../components/CouponList";

function Dashboard() {
  const [coupons, setCoupons] = useState([]);

  const addCoupon = (coupon) => {
    setCoupons([...coupons, { ...coupon, id: Date.now() }]);
  };

  const deleteCoupon = (id) => {
    setCoupons(coupons.filter((c) => c.id !== id));
  };

  return (
    <div>
      <CouponForm addCoupon={addCoupon} />
      <CouponList coupons={coupons} deleteCoupon={deleteCoupon} />
    </div>
  );
}

export default Dashboard;