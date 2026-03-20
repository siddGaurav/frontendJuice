import React from "react";
import { useNavigate } from "react-router-dom";
import './OrderSucc.css'

const OrderSuccess = () => {
    const navigate = useNavigate();

    return (
        <div className="success-page">
            <div className="success-box">
                <h1>✅ Order Placed Successfully</h1>
                <p>Thank you for your purchase</p>

                <button onClick={() => navigate("/")}>
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default OrderSuccess;