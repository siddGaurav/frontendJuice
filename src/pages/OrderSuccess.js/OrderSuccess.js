import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSucc.css";
import { OrderDetails } from "../../Api/order";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showDetails, setShowDetails] = useState(false);
  const [details, setDetailsData] = useState(null);

  const orderId = location.state?.orderId;

  // =========================================
  // GET ORDER DETAILS
  // =========================================
  useEffect(() => {
    const getData = async () => {
      try {
        const response = await OrderDetails();



        setDetailsData(response?.data || null);
      } catch (error) {
        console.log("Order Details Error:", error);
      }
    };

    getData();
  }, []);


  console.log(details,"data here")

  // =========================================
  // SHOW DETAILS AFTER 3 SECONDS
  // =========================================
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDetails(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="success-page">

      {/* =========================================
          BACKGROUND
      ========================================= */}

      <div className="success-glow success-glow-one"></div>
      <div className="success-glow success-glow-two"></div>


      <div
        className={`success-box ${
          showDetails ? "details-open" : ""
        }`}
      >

        {/* =========================================
            SUCCESS AREA
        ========================================= */}

        <div className="success-main">

          <div className="success-icon-wrapper">
            <div className="success-icon">
              ✓
            </div>
          </div>

          <span className="success-label">
            ORDER CONFIRMED
          </span>

          <h1>
            Order Placed Successfully!
          </h1>

          <p className="success-message">
            Thank you for your purchase.
            Your fresh juice is being prepared
            with care.
          </p>

          {(details?.id || orderId) && (
            <div className="success-order-id">
              Order ID:

              <strong>
                #{details?.order_txn_id || orderId}
              </strong>
            </div>
          )}

        </div>


        {/* =========================================
            ORDER DETAILS
        ========================================= */}

        {showDetails && (
          <div className="order-details">

            {/* =========================================
                DELIVERY ADDRESS
            ========================================= */}

            <div className="details-card">

              <div className="details-card-header">

                <div className="details-icon">
                  📍
                </div>

                <div>
                  <span>
                    DELIVERY ADDRESS
                  </span>

                  <h3>
                    Delivery Details
                  </h3>
                </div>

              </div>


              <div className="address-content">

                {!details ? (
                  <p>
                    Loading address...
                  </p>
                ) : (
                  <>
                    <p>
                      {details.order_address ||
                        "Address information not available"}
                    </p>

                    <p>
                      {details.city || ""}
                      {details.city && details.state
                        ? ", "
                        : ""}
                      {details.state || ""}
                      {details.state && details.country
                        ? ", "
                        : ""}
                      {details.country || ""}
                    </p>

                    <p>
                      ZIP: {details.zipCode || "N/A"}
                    </p>

                    <p>
                      Phone: {details.phoneNumber || "N/A"}
                    </p>
                  </>
                )}

              </div>

            </div>


            {/* =========================================
                ORDER ITEMS
            ========================================= */}

            <div className="details-card">

              <div className="details-card-header">

                <div className="details-icon">
                  🛒
                </div>

                <div>
                  <span>
                    YOUR ORDER
                  </span>

                  <h3>
                    Order Items
                  </h3>
                </div>

              </div>


              <div className="success-items">

                {!details ? (

                  <p>
                    Loading items...
                  </p>

                ) : !details.order_details ||
                  details.order_details.length === 0 ? (

                  <p>
                    No order items found.
                  </p>

                ) : (

                  details.order_details.map(
                    (item, index) => {

                      // =================================
                      // PRODUCT PRICE
                      // =================================

                      const price = Number(
                        item.product_price || 0
                      );


                      // =================================
                      // PRODUCT QUANTITY
                      // IMPORTANT:
                      // API FIELD = price_qty
                      // =================================

                      const quantity = Number(
                        item.price_qty || 0
                      );


                      // =================================
                      // CALCULATE PRODUCT TOTAL
                      // price × quantity
                      // =================================

                      const calculatedTotal =
                        price * quantity;


                      return (
                        <div
                          className="success-item"
                          key={
                            item.id || index
                          }
                        >

                          {/* =========================
                              PRODUCT IMAGE
                          ========================= */}

                          <div className="success-item-image">

                            {item.product_image ? (

                              <img
                                src={
                                  item.product_image
                                }
                                alt={
                                  item.product_name ||
                                  "Product"
                                }
                              />

                            ) : (

                              <span>
                                🍊
                              </span>

                            )}

                          </div>


                          {/* =========================
                              PRODUCT INFO
                          ========================= */}

                          <div className="success-item-info">

                            <h4>
                              {item.product_name ||
                                `Product #${item.product_id}`}
                            </h4>

                            <p>
                              ₹{price} × {quantity} + GST
                            </p>

                          </div>


                          {/* =========================
                              CALCULATED TOTAL
                          ========================= */}

                          <strong>
                            ₹
                            {calculatedTotal.toFixed(
                              2
                            )}
                          </strong>

                        </div>
                      );
                    }
                  )

                )}

              </div>

            </div>


            {/* =========================================
                PRICE DETAILS
            ========================================= */}

            <div className="details-card price-card">

              <div>

                <span>
                  TOTAL AMOUNT
                </span>

                <h3>
                  ₹
                  {Number(
                    details?.order_total_amount || 0
                  ).toFixed(2)}
                </h3>

              </div>


              {/* =========================
                  PAYMENT STATUS
              ========================= */}

              <div className="payment-status">

                <span>
                  STATUS
                </span>

                <strong>

                  ✓{" "}

                  {details?.order_status
                    ? details.order_status
                        .charAt(0)
                        .toUpperCase() +
                      details.order_status.slice(1)
                    : "Pending"}

                </strong>

              </div>

            </div>


            {/* =========================================
                PAYMENT MODE
            ========================================= */}

            <div className="details-card">

              <div className="details-card-header">

                <div className="details-icon">
                  💳
                </div>

                <div>
                  <span>
                    PAYMENT
                  </span>

                  <h3>
                    Payment Method
                  </h3>
                </div>

              </div>


              <div className="address-content">

                <p>
                  {details?.order_payment_mode ||
                    "N/A"}
                </p>

              </div>

            </div>


            {/* =========================================
                DELIVERY INFO
            ========================================= */}

            <div className="delivery-info">

              <div>

                <span className="delivery-icon">
                  🚚
                </span>

                <div>

                  <strong>
                    Freshness is on its way!
                  </strong>

                  <p>
                    Your order will be delivered
                    to your selected address.
                  </p>

                </div>

              </div>

            </div>


            {/* =========================================
                CONTINUE SHOPPING
            ========================================= */}

            <button
              className="success-button"
              onClick={() => navigate("/")}
            >

              <span>
                Continue Shopping
              </span>

              <b>
                →
              </b>

            </button>

          </div>
        )}

      </div>

    </div>
  );
};

export default OrderSuccess;