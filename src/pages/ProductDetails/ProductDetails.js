import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { useCart } from "../../context/CartContext";
import anime from "animejs";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const imageRef = useRef(null);
  const infoRef = useRef(null);
  const addButtonRef = useRef(null);

  const DBRul = process.env.REACT_APP_DBURL;

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${DBRul}product/${id}`
        );

        const result = await response.json();

        setProduct(result?.data || null);
      } catch (error) {
        console.error(
          "Error fetching product:",
          error
        );
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, DBRul]);

  useEffect(() => {
    if (!product) return;

    anime({
      targets: imageRef.current,
      opacity: [0, 1],
      scale: [0.88, 1],
      translateY: [20, 0],
      duration: 850,
      easing: "easeOutExpo",
    });

    anime({
      targets: infoRef.current,
      opacity: [0, 1],
      translateX: [50, 0],
      duration: 850,
      delay: 150,
      easing: "easeOutExpo",
    });
  }, [product]);

  if (!product) {
    return (
      <div className="product-loading">
        <div className="loading-spinner"></div>
        <p>Loading fresh juice...</p>
      </div>
    );
  }

  const price = Number(product.product_price) || 0;

  const totalPrice = price * quantity;

  const handleAddToCart = async () => {
    if (adding) return;

    try {
      setAdding(true);

      const result = await addToCart(
        product,
        quantity
      );

      if (result?.status === "success") {
        toast.success("Fresh juice added to cart!");

        if (addButtonRef.current) {
          anime({
            targets: addButtonRef.current,
            scale: [1, 1.08, 0.96, 1],
            duration: 600,
            easing: "easeOutElastic(1, .7)",
          });
        }
      } else {
        toast.error(
          result?.message ||
            "Unable to add product to cart"
        );
      }
    } catch (error) {
      console.error(
        "Add to cart error:",
        error
      );

      toast.error(
        "Something went wrong. Please try again."
      );
    } finally {
      setAdding(false);
    }
  };

  return (
    <>
      <main className="product-details">

        <div className="details-container">

          {/* Back */}

          <button
            onClick={() => navigate(-1)}
            className="back-button"
          >
            <span>←</span>
            Back to Products
          </button>


          {/* Product */}

          <div className="product-details-content">

            {/* =================================
                IMAGE SECTION
            ================================= */}

            <div
              ref={imageRef}
              className="product-image-section"
            >

              <div className="product-image-glow"></div>

              <div className="fresh-badge">
                <span>✦</span>
                Fresh & Natural
              </div>

              <div className="product-image-card">

                <img
                  src={product.product_img}
                  alt={product.product_name}
                  className="details-product-image"
                />

              </div>

              <div className="image-shadow"></div>

            </div>


            {/* =================================
                PRODUCT INFO
            ================================= */}

            <div
              ref={infoRef}
              className="product-info-section"
            >

              <span className="product-category">
                PREMIUM JUICE
              </span>

              <h1>
                {product.product_name}
              </h1>

              <div className="product-rating">
                <span className="stars">
                  ★★★★★
                </span>

                <span>
                  Fresh & Healthy
                </span>
              </div>


              {/* Price */}

              <div className="details-price-box">

                <span className="price-label">
                  Price
                </span>

                <strong className="details-product-price">
                  ₹{price.toFixed(2)}
                </strong>

                {product.product_size && (
                  <span className="price-size">
                    / {product.product_size}{" "}
                    {product.product_unit}
                  </span>
                )}

              </div>


              {/* Size */}

              <div className="product-meta">

                <div className="meta-item">

                  <span className="meta-icon">
                    🍹
                  </span>

                  <div>
                    <small>
                      SIZE
                    </small>

                    <strong>
                      {product.product_size}{" "}
                      {product.product_unit}
                    </strong>
                  </div>

                </div>


                <div className="meta-item">

                  <span className="meta-icon">
                    🌿
                  </span>

                  <div>
                    <small>
                      QUALITY
                    </small>

                    <strong>
                      100% Natural
                    </strong>
                  </div>

                </div>

              </div>


              {/* Description */}

              <div className="product-info-block">

                <h3>
                  Description
                </h3>

                <p>
                  {product.product_desc ||
                    "Fresh and delicious juice made with quality ingredients."}
                </p>

              </div>


              {/* Benefits */}

              <div className="product-info-block benefits-block">

                <h3>
                  Health Benefits
                </h3>

                <p>
                  {product.product_benifit ||
                    "A refreshing and healthy choice for your everyday lifestyle."}
                </p>

              </div>


              {/* Quantity */}

              <div className="quantity-section">

                <span>
                  Quantity
                </span>

                <div className="quantity-selector">

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(
                        (q) =>
                          Math.max(1, q - 1)
                      )
                    }
                    disabled={quantity <= 1}
                  >
                    −
                  </button>

                  <strong>
                    {quantity}
                  </strong>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity(
                        (q) => q + 1
                      )
                    }
                  >
                    +
                  </button>

                </div>

              </div>


              {/* Total */}

              <div className="product-total">

                <span>
                  Total
                </span>

                <strong>
                  ₹{totalPrice.toFixed(2)}
                </strong>

              </div>


              {/* Add Cart */}

              <button
                ref={addButtonRef}
                onClick={handleAddToCart}
                className="add-to-cart-button"
                disabled={adding}
              >
                <span>
                  {adding
                    ? "Adding..."
                    : "Add to Cart"}
                </span>

                <span className="cart-arrow">
                  →
                </span>
              </button>


              {/* Bottom Info */}

              <div className="product-trust">

                <div>
                  <span>✓</span>
                  Fresh Product
                </div>

                <div>
                  <span>✓</span>
                  Secure Order
                </div>

                <div>
                  <span>✓</span>
                  Fast Delivery
                </div>

              </div>

            </div>
          </div>
        </div>
      </main>


      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
        toastClassName="custom-toast"
      />
    </>
  );
};

export default ProductDetails;