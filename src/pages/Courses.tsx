import React from 'react';
import CourseCard from '../components/CourseCard';
import { courses } from '../data/mockData';

const Courses = () => {
  return (
    <div className="container">
      <h1 className="section-title">Explore Our Courses</h1>
      <div className="course-grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

export default Courses;
