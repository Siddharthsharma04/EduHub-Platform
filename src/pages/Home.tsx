import React from 'react';
import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/mockData';

const Home = () => {
  return (
    <div>
      <Hero />
      <div className="container">
        <h2 className="section-title">Featured Courses</h2>
        <div className="course-grid">
          {courses.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
