import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

import "./ReviewOrder.css";
import { OrderApi } from "../../Api/order";

const ReviewOrder = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    if (!state) return <p>No order data</p>;

    const confirmOrder = async () => {
        try {
            // console.log(state, "dfghjk")
            const res = await OrderApi(state);

            console.log(res)
            // console.log()

            if (res.status === "success") {



                navigate("/order-success", {
                    state: { orderId: res.data.id }
                });
            } else {
                alert("Order failed");
            }
        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };
    return (
        <div className="review-page">
            <div className="review-container">

                <h2>Review Your Order</h2>

                {state.items.map(item => (
                    <div key={item.id} className="review-item">
                        <span>{item.product.product_name}</span>
                        <span>
                            {item.product_qty} × ₹{item.product.product_price}
                        </span>
                    </div>
                ))}

                <h3>Total: ₹{state.total_amount}</h3>

                <button className="confirm-btn" onClick={confirmOrder}>
                    Confirm Order
                </button>
            </div>
        </div>
    );
};

export default ReviewOrder;