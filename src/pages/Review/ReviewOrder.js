import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./ReviewOrder.css";
import { OrderApi } from "../../Api/order";

const ReviewOrder = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="review-page">
        <div className="review-container">
          <h2>No order data found</h2>
        </div>
      </div>
    );
  }

  const confirmOrder = async () => {
    try {
      console.log("Order data:", state);

      const res = await OrderApi(state);

      console.log("Order response:", res);

      if (res.status === "success") {
        navigate("/order-success", {
          state: {
            orderId: res.data.id,
          },
        });
      } else {
        alert(res.message || "Order failed");
      }
    } catch (error) {
      console.error("Order error:", error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="review-page">
      <div className="review-container">

        {/* Header */}

        <div className="review-header">
          <span className="review-label">
            ORDER SUMMARY
          </span>

          <h2>
            Review Your Order
          </h2>

          <p>
            Please check your items before confirming your order.
          </p>
        </div>


        {/* Items */}

        <div className="review-items">

          {state.items?.map((item) => {

            // Product object
            const product = item.product || {};

            // Image field handle
            const productImage =
              product.image ||
              product.product_image ||
              product.product_img ||
              product.productImage ||
              item.image ||
              item.product_image;

            const productName =
              product.product_name ||
              product.name ||
              "Product";

            const productPrice =
              product.product_price ||
              product.price ||
              0;

            return (
              <div
                key={item.id}
                className="review-item"
              >

                {/* Product Image */}

                <div className="review-image">

                  {productImage ? (
                    <img
                      src={productImage}
                      alt={productName}
                    />
                  ) : (
                    <div className="no-image">
                      🍊
                    </div>
                  )}

                </div>


                {/* Product Info */}

                <div className="review-product-info">

                  <h3>
                    {productName}
                  </h3>

                  <p>
                    ₹{productPrice} × {item.product_qty}
                  </p>

                </div>


                {/* Item Total */}

                <div className="review-item-total">

                  ₹
                  {Number(productPrice) *
                    Number(item.product_qty || 0)}

                </div>

              </div>
            );
          })}

        </div>


        {/* Total */}

        <div className="review-total">

          <span>
            Total Amount
          </span>

          <strong>
            ₹{state.total_amount}
          </strong>

        </div>


        {/* Confirm */}

        <button
          className="confirm-btn"
          onClick={confirmOrder}
        >
          Confirm Order
          <span>→</span>
        </button>

      </div>
    </div>
  );
};

export default ReviewOrder;