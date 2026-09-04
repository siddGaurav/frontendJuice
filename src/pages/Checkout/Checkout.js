import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Checkout.css';
import { ApplyCouponApi } from '../../Api/CheckOUT';

const Checkout = () => {
  const { cartItems } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});
  const [couponStatus, setCouponStatus] = useState("");

  const [priceDetails, setPriceDetails] = useState({
    order_total_amount: 0,
    gstAmount: 0,
    discount: 0,
    finalAmount: 0,
    qty: 0
  });

  const [formData, setFormData] = useState({
    phoneNumber: '',
    order_address: '',
    city: '',
    zipCode: '',
    country: '',
    order_payment_mode: '',
    order_coupon_code: ''
  });
console.log(formData,"yehe address")
  // 🔥 Fetch price on cart change
  useEffect(() => {
    fetchPrice("");
  }, [cartItems]);





  const fetchPrice = async (couponCode) => {
    try {
      const res = await ApplyCouponApi({
        order_coupon_code: couponCode,
      });

      if (res.status === "success") {
        setPriceDetails(res.data);
      }
    } catch (error) {
      console.log("Price fetch error", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setErrors({
      ...errors,
      [e.target.name]: ""
    });
  };

  // ✅ Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.order_address.trim())
      newErrors.order_address = "Address is required";

    if (!formData.city.trim())
      newErrors.city = "City is required";

    if (!formData.country.trim())
      newErrors.country = "Country is required";

    if (!/^[0-9]{10}$/.test(formData.phoneNumber))
      newErrors.phoneNumber = "Phone must be 10 digits";

    if (!/^[0-9]{6}$/.test(formData.zipCode))
      newErrors.zipCode = "Zip must be 6 digits";

    if (!formData.order_payment_mode)
      newErrors.order_payment_mode = "Select payment method";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ Apply Coupon
  const applyCoupon = async () => {
    if (!formData.order_coupon_code.trim()) {
      setCouponStatus("Enter coupon code");
      return;
    }

    try {
      const res = await ApplyCouponApi({
        order_coupon_code: formData.order_coupon_code,
      });

      if (res.status === "success") {
        setPriceDetails(res.data);
        setCouponStatus(res.message);
      } else {
        setCouponStatus(res.message || "Invalid coupon");
      }
    } catch {
      setCouponStatus("Coupon error");
    }
  };

  // ✅ Remove Coupon
  const removeCoupon = () => {
    setFormData({ ...formData, order_coupon_code: "" });
    setCouponStatus("");
    fetchPrice("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    if (!validateForm()) return;

    const previewData = {
      ...formData,
      total_amount: priceDetails.finalAmount,
      gst: priceDetails.gstAmount,
      subtotal: priceDetails.order_total_amount,
      discount: priceDetails.discount,
      items: cartItems
    };

    navigate("/review-order", { state: previewData });
  };

  const isFormValid =
    formData.order_address &&
    formData.city &&
    formData.country &&
    /^[0-9]{10}$/.test(formData.phoneNumber) &&
    /^[0-9]{6}$/.test(formData.zipCode) &&
    formData.order_payment_mode;

  return (
    <div className="checkout">
      <div className="checkout-container">

        {/* LEFT */}
        <div className="checkout-left">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h2>Shipping Details</h2>

            <input name="order_address" placeholder="Address"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.order_address ? "error-input" : ""}
            />
            {errors.order_address && <p className="error-text">{errors.order_address}</p>}

            <input name="city" placeholder="City"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.city ? "error-input" : ""}
            />
            {errors.city && <p className="error-text">{errors.city}</p>}
            <input name="state" placeholder="state"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.city ? "error-input" : ""}
            />
            {errors.city && <p className="error-text">{errors.city}</p>}

            <input name="zipCode" placeholder="Zip Code"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.zipCode ? "error-input" : ""}
            />
            {errors.zipCode && <p className="error-text">{errors.zipCode}</p>}


            <input name="phoneNumber" placeholder="Phone"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.phoneNumber ? "error-input" : ""}
            />
            {errors.phoneNumber && <p className="error-text">{errors.phoneNumber}</p>}

            {/* <imput name="state" placeholder="state"
              onChange={handleChange}
              className={errors.city ? "error-input" : ""}
            />
            {errors.city && <p className="error-text">{errors.city}</p>}

 */}




            <input name="country" placeholder="Country"
              onChange={handleChange}
              onInput={handleChange}
              className={errors.country ? "error-input" : ""}
            />
            {errors.country && <p className="error-text">{errors.country}</p>}

            <h3>Payment</h3>
            <div className="payment-options">
              <div
                onClick={() => setFormData({ ...formData, order_payment_mode: "ONLINE" })}
                className={formData.order_payment_mode === "ONLINE" ? "active-payment" : ""}
              >
                Online
              </div>
              <div
                onClick={() => setFormData({ ...formData, order_payment_mode: "COD" })}
                className={formData.order_payment_mode === "COD" ? "active-payment" : ""}
              >
                Cash on Delivery
              </div>
            </div>
            {errors.order_payment_mode && (
              <p className="error-text">{errors.order_payment_mode}</p>
            )}

            {/* 🔥 Coupon Section BACK */}
            <div className="coupon-box">
              <input
                name="order_coupon_code"
                placeholder="Enter coupon"
                value={formData.order_coupon_code}
                onChange={handleChange}
              />
              <button type="button" onClick={applyCoupon}>
                Apply
              </button>
            </div>

            {couponStatus && (
              <p className={priceDetails.discount > 0 ? "success" : "error-text"}>
                {couponStatus}
                {priceDetails.discount > 0 && (
                  <span
                    style={{ marginLeft: 10, cursor: "pointer", color: "red" }}
                    onClick={removeCoupon}
                  >
                    Remove
                  </span>
                )}
              </p>
            )}

            <button
              className="place-order-btn"
              disabled={!isFormValid}
            >
              Continue
            </button>
          </form>
        </div>

        {/* RIGHT */}
        <div className="checkout-right">
          <h3>Price Details</h3>

          <div className="price-row">
            <span>Subtotal ({priceDetails.qty} items)</span>
            <span>₹{priceDetails.order_total_amount}</span>
          </div>

          <div className="price-row">
            <span>GST</span>
            <span>₹{priceDetails.gstAmount}</span>
          </div>

          {priceDetails.discount > 0 && (
            <div className="price-row discount">
              <span>Discount</span>
              <span>- ₹{priceDetails.discount}</span>
            </div>
          )}

          <div className="price-row total">
            <span>Total Payable</span>
            <span>₹{priceDetails.finalAmount}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;