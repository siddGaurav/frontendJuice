import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { useCart } from '../../context/CartContext';
import anime from 'animejs';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const imageRef = useRef(null);
  const infoRef = useRef(null);
  const addButtonRef = useRef(null);

  // ✅ Fetch single product from API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:8081/api/v1/product/${id}`
        );
        const result = await response.json();
        // if(result){
        //  console.log(result,"yehe data")
        // }
        setProduct(result?.data || null);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    if (id) fetchProduct();
  }, [id]);


  console.log(product)

  // ✅ Animation
  useEffect(() => {
    if (product) {
      anime({
        targets: imageRef.current,
        opacity: [0, 1],
        scale: [0.9, 1],
        duration: 800,
        easing: 'easeOutExpo'
      });

      anime({
        targets: infoRef.current,
        opacity: [0, 1],
        translateX: [50, 0],
        duration: 800,
        delay: 200,
        easing: 'easeOutExpo'
      });
    }
  }, [product]);

  if (!product) {
    return <p style={{ textAlign: "center" }}>Loading...</p>;
  }

 const handleAddToCart = async () => {
  try {
   const NotAuth= await addToCart(product, quantity); // 🔥 main fix
   if(NotAuth.status === "success"){
     toast.success("Added to cart!");

    if (addButtonRef.current) {
      anime({
        targets: addButtonRef.current,
        scale: [1, 1.2, 1],
        duration: 500,
        easing: 'easeOutElastic(1, .8)'
      });
    };

    

   }else{

   }

   

  } catch (err) {
    toast.error("Error adding to cart");
  }
};


  console.log()

  return (
    <>
    <div className="product-details">
      <div className="details-container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>

        <div className="product-details-content">

          <div ref={imageRef} className="product-image-section">
            <img
              src={product.product_img}
              alt={product.product_name}
              className="details-product-image"
            />
          </div>

          <div ref={infoRef} className="product-info-section">
            <h1>{product.product_name}</h1>

            <p className="details-product-price">
              ₹{Number(product.product_price).toFixed(2)}
            </p>

            <p>
              <strong>Size:</strong> {product.product_size} {product.product_unit}
            </p>

            <div className="product-description">
              <h3>Description</h3>
              <p>{product.product_desc}</p>
            </div>

            <div className="product-benefits">
              <h3>Health Benefits</h3>
              <p>{product.product_benifit}</p>
            </div>

            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
              >
                −
              </button>

              <span style={{ margin: "0 10px" }}>{quantity}</span>

              <button
                onClick={() => setQuantity(q => q + 1)}
              >
                +
              </button>
            </div>

            <div style={{ marginTop: "15px" }}>
              <strong>
                Total: ₹{(product.product_price * quantity).toFixed(2)}
              </strong>
            </div>

            <button
              ref={addButtonRef}
              onClick={handleAddToCart}
              className="add-to-cart-button"
            >
              Add to Cart
            </button>

          </div>
        </div>
      </div>
    </div>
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