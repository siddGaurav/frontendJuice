
import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import anime from 'animejs';
import { useSearchParams } from "react-router-dom";



// import productsData from '../../data/products.json';
import './Home.css';




const Home = () => {

  const heroTitleRef = useRef(null);
  const heroSubtitleRef = useRef(null);
  const heroButtonRef = useRef(null);
  const featureCardsRef = useRef([]);
  // const { fetchCart } = useCart();
  const sliderRef = useRef(null);
  // const {addToCart} = useCart
  const [products, setProducts] = React.useState([]);
  const [searchParams] = useSearchParams();





  const nevigate = useNavigate()

  // const fetch = async()=>{
  //   const dada = await fetchCart()
  //   console.log(dada,"kam ho gya ")
  // }
  // useEffect(()=>{
  //   fetch()
  // })



  // useEffect(()=>{
  //   const ProductAll = async()=>{
  //     try{
  //       const ProductsData = await fetch('http://localhost:8081/api/v1/product/')
  //       const data = await ProductsData.json();
  //        setProducts(data?.data?.items || []);


  //     }catch(err){
  //    console.log(err)
  //     }
  //   };
  //   ProductAll()


  // },[])
  const DBRul = process.env.REACT_APP_DBURL
  const phone = process.env.REACT_APP_PHONE
  console.log(DBRul, phone, "data nh aarha he")

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = searchParams.get("q") || "";




        const response = await fetch(
          `${DBRul?.replace(/\/$/, "")}/product/search?q=${encodeURIComponent(query)}`
        );

        const data = await response.json();
        console.log(data, "kam ho gya ")

        setProducts(data?.data?.items || []);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, [searchParams, DBRul]);





  // useEffect(()=>{
  //   const 
  // })





  // Hero text reveal animation
  useEffect(() => {
    const textWrapper = heroTitleRef.current;
    if (textWrapper) {
      textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");

      anime.timeline({ loop: false })
        .add({
          targets: '.hero-title .letter',
          opacity: [0, 1],
          translateY: [50, 0],
          delay: anime.stagger(50),
          duration: 1000,
          easing: 'easeOutExpo'
        })
        .add({
          targets: heroSubtitleRef.current,
          opacity: [0, 1],
          translateY: [30, 0],
          duration: 800,
          easing: 'easeOutExpo'
        }, '-=500')
        .add({
          targets: heroButtonRef.current,
          opacity: [0, 1],
          scale: [0.8, 1],
          duration: 600,
          easing: 'easeOutElastic(1, .8)'
        }, '-=400');
    }
  }, []);


  // Scroll-triggered animations for features
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          anime({
            targets: featureCardsRef.current,
            opacity: [0, 1],
            scale: [0.8, 1],
            delay: anime.stagger(150),
            duration: 800,
            easing: 'easeOutElastic(1, .8)'
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    const featuresSection = document.querySelector('.features');
    if (featuresSection) observer.observe(featuresSection);

    return () => observer.disconnect();
  }, []);



  // Horizontal slider animation
  useEffect(() => {
    if (sliderRef.current) {
      const slider = sliderRef.current;
      const scrollWidth = slider.scrollWidth - slider.clientWidth;

      anime({
        targets: slider,
        scrollLeft: scrollWidth,
        duration: 20000,
        easing: 'linear',
        loop: true,
        direction: 'alternate'
      });
    }
  }, []);

  // Button ripple effect
  const handleButtonClick = (e) => {
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    button.appendChild(ripple);

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    anime({
      targets: ripple,
      width: size,
      height: size,
      left: x,
      top: y,
      opacity: [0.6, 0],
      scale: [0, 1],
      duration: 600,
      easing: 'easeOutQuad',
      complete: () => ripple.remove()
    });
  };






  const click = (id) => {
    console.log("clicked id:", id);
    nevigate(`/product/${id}`);
  };
  return (
    <div className="home">


      {/* Hero Section */}
      <section className="hero">

 <video
  src="https://res.cloudinary.com/dsp64fcfy/video/upload/v1789019442/rkdruag3okpoqnu7m3gn.mp4"
  autoPlay
  loop
  muted
  playsInline
  className="hero-video"
></video>

  <div className="hero-background">
  </div>

  <div className="hero-content">
    <h1 ref={heroTitleRef} className="hero-title">
      Fresh Juice Store
    </h1>

    <p ref={heroSubtitleRef} className="hero-subtitle">
      100% Natural, Freshly Squeezed Juices for a Healthy Lifestyle
    </p>

    <Link
      ref={heroButtonRef}
      to="/products"
      className="hero-button jelly-btn"
      onClick={handleButtonClick}
    >
      Order Fresh Juice
    </Link>
  </div>

</section>

      {/* Horizontal Juice Slider */}
      <section className="juice-slider-section">
        <h2 className="slider-title">Our Fresh Collection</h2>
        <div ref={sliderRef} className="juice-slider">
          {[...products, ...products].map((product, index) => (
            <div key={index}
              onClick={() => click(product.id)}
              className="slider-item">
              <img src={product.product_img} alt={product.product} />
              <h3>{product.product_name}</h3>
              <p>₹{Number(product.product_price || 0).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
    <section className="features">

  <div className="features-container">

    <div className="features-heading">

      <span className="features-subtitle">
        WHY CHOOSE US
      </span>

      <h2 className="section-title">
        Freshness You Can <span>Trust</span>
      </h2>

      <p>
        We believe great juice starts with great
        ingredients. That's why we bring you
        fresh, natural and delicious juices.
      </p>

    </div>


    <div className="features-grid">

      <div ref={(el) => (featureCardsRef.current[0] = el)} className="feature-card">

        <div className="feature-icon">
          🍊
        </div>

        <h3>
          100% Fresh
        </h3>

        <p>
          Fresh fruits and quality ingredients
          in every bottle.
        </p>

      </div>


      <div ref={(el) => (featureCardsRef.current[1] = el)} className="feature-card">

        <div className="feature-icon">
          🌿
        </div>

        <h3>
          100% Natural
        </h3>

        <p>
          No unnecessary additives.
          Just pure natural goodness.
        </p>

      </div>


      <div ref={(el) => (featureCardsRef.current[2] = el)} className="feature-card">

        <div className="feature-icon">
          ❤️
        </div>

        <h3>
          Made With Care
        </h3>

        <p>
          Every bottle is prepared with
          freshness and care.
        </p>

      </div>


      <div ref={(el) => (featureCardsRef.current[3] = el)} className="feature-card">

        <div className="feature-icon">
          🚚
        </div>

        <h3>
          Fast Delivery
        </h3>

        <p>
          Fresh juice delivered quickly
          right to your doorstep.
        </p>

      </div>

    </div>

  </div>

</section>
      {/* Testimonials Section */}
      {/* <section className="testimonials">
        <div className="testimonials-container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                onClick={() => click(testimonial.id)}
                className="testimonial-card"
              >
                <div className="testimonial-stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-name">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}


    </div>
  );
};

export default Home;