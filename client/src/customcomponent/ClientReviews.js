import React, { useEffect, useRef } from 'react';
import '../cssfiles/ClientReviews.css';

const ClientReviews = () => {
  const containerRef = useRef(null);
  const reviewElementsRef = useRef([]);

  const reviews = [
    {
      name: "Ayesha Perera",
      title: "Regular Customer",
      content: "I ordered a custom gift box for my sister's birthday — beautifully packed and delivered on time. She loved every bit of it!",
      rating: 5,
      date: "June 15, 2024",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      colorClass: "card-color-1"
    },
    {
      name: "Nimal Silva",
      title: "First-Time Buyer",
      content: "The flower bouquet was fresh and elegant. It was the perfect gift for my anniversary. Highly recommended!",
      rating: 5,
      date: "May 3, 2024",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      colorClass: "card-color-2"
    },
    {
      name: "Dilani Fernando",
      title: "Gift Lover",
      content: "Rosora’s packaging is so classy! You can feel the care that goes into every detail. I’ll be ordering again soon.",
      rating: 4.5,
      date: "April 22, 2024",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      colorClass: "card-color-3"
    },
    {
      name: "Tharindu Jayasena",
      title: "Surprise Giver",
      content: "I sent a custom flower box as a surprise, and it was flawless. Beautiful design and fast delivery!",
      rating: 5,
      date: "March 10, 2024",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      colorClass: "card-color-4"
    },
    {
      name: "Meenu Rajapaksha",
      title: "Happy Customer",
      content: "You can really feel the love in each gift. Rosora made my friend’s day extra special with their elegant box.",
      rating: 4,
      date: "February 28, 2024",
      image: "https://randomuser.me/api/portraits/women/33.jpg",
      colorClass: "card-color-5"
    },
    {
      name: "Sajith Peris",
      title: "Repeat Buyer",
      content: "Every time I order from Rosora, it’s a smooth and joyful experience. The quality is consistently amazing!",
      rating: 5,
      date: "January 15, 2024",
      image: "https://randomuser.me/api/portraits/men/22.jpg",
      colorClass: "card-color-6"
    }
  ];

  const createStars = (rating) => {
    let stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={`full-${i}`} className="fas fa-star star"></i>);
    }
    
    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt star"></i>);
    }
    
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="far fa-star star"></i>);
    }
    
    return stars;
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerWidth = container.offsetWidth;
    const containerHeight = container.offsetHeight;
    const elements = reviewElementsRef.current;

    const animations = [];

    elements.forEach((element, index) => {
      if (!element) return;

      const left = Math.random() * (containerWidth - 220);
      const top = Math.random() * (containerHeight - 200);
      
      element.style.left = `${left}px`;
      element.style.top = `${top}px`;
      
      const rotation = (Math.random() * 10) - 5;
      element.style.transform = `rotate(${rotation}deg)`;
      
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.2 + Math.random() * 0.3;
      
      let x = left;
      let y = top;
      let dx = Math.cos(angle) * speed;
      let dy = Math.sin(angle) * speed;
      
      function animate() {
        x += dx;
        y += dy;
        
        if (x <= 0 || x >= containerWidth - element.offsetWidth) {
          dx = -dx;
          dy += (Math.random() - 0.5) * 0.2;
        }
        
        if (y <= 0 || y >= containerHeight - element.offsetHeight) {
          dy = -dy;
          dx += (Math.random() - 0.5) * 0.2;
        }
        
        const currentSpeed = Math.sqrt(dx * dx + dy * dy);
        const normalizedSpeed = speed / currentSpeed;
        dx *= normalizedSpeed;
        dy *= normalizedSpeed;
        
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
        
        animations[index] = requestAnimationFrame(animate);
      }
      
      animations[index] = requestAnimationFrame(animate);
    });

    const handleResize = () => {
      const newWidth = container.offsetWidth;
      const newHeight = container.offsetHeight;
      
      elements.forEach(element => {
        if (!element) return;
        let x = parseFloat(element.style.left);
        let y = parseFloat(element.style.top);
        
        if (x > newWidth - element.offsetWidth) {
          x = newWidth - element.offsetWidth;
        }
        
        if (y > newHeight - element.offsetHeight) {
          y = newHeight - element.offsetHeight;
        }
        
        element.style.left = `${x}px`;
        element.style.top = `${y}px`;
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      animations.forEach(animation => cancelAnimationFrame(animation));
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="client-reviews-container">
      <div className="left-column" ref={containerRef}>
        {reviews.map((review, index) => (
          <div 
            key={index}
            ref={el => reviewElementsRef.current[index] = el}
            className={`floating-review ${review.colorClass}`}
          >
            <div className="review-header">
              <img src={review.image} alt={review.name} className="profile-img" />
              <div className="reviewer-info">
                <span className="reviewer-name">{review.name}</span>
                <span className="reviewer-title">{review.title}</span>
              </div>
            </div>
            <div className="review-content">
              {review.content}
            </div>
            <div className="review-rating">
              {createStars(review.rating)}
            </div>
            <div className="review-date">
              {review.date}
            </div>
          </div>
        ))}
      </div>
      
      <div className="right-column">
        <div className="section-title">What Our Customers Say</div>
        <h1 className="main-title">Gifts That Made Their Moments</h1>
        <p className="description">
          Here’s what our happy customers love about Rosora:
        </p>
        <ul className="benefit-list">
          <li className="benefit-item">
            <p className="benefit-text">Beautifully packed gifts with a personal touch</p>
          </li>
          <li className="benefit-item">
            <p className="benefit-text">Fresh, elegant flower arrangements made with care</p>
          </li>
          <li className="benefit-item">
            <p className="benefit-text">On-time delivery that surprises and delights</p>
          </li>
          <li className="benefit-item">
            <p className="benefit-text">Thoughtful customer service that puts you first</p>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ClientReviews;
