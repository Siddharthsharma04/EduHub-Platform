import React from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

interface CourseProps {
  course: {
    id: number;
    title: string;
    instructor: string;
    price: number;
    image: string;
    category: string;
  };
}

const CourseCard = ({ course }: CourseProps) => {
  const { addToCart } = useCart();

  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} className="course-image" />
      <div className="course-info">
        <span className="course-category">{course.category}</span>
        <h3 className="course-title">{course.title}</h3>
        <p className="course-instructor">by {course.instructor}</p>
        <div className="course-footer">
          <span className="course-price">${course.price}</span>
          <button 
            className="btn btn-primary" 
            onClick={() => addToCart(course)}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
