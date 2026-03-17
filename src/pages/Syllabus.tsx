import React from 'react';
import { syllabus } from '../data/mockData';

const Syllabus = () => {
  return (
    <div className="container">
      <h1 className="section-title">Course Syllabus</h1>
      {syllabus.map((item, idx) => (
        <div key={idx} style={{ marginBottom: '3rem' }}>
          <h2 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{item.subject}</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Topics Covered</th>
              </tr>
            </thead>
            <tbody>
              {item.modules.map((mod) => (
                <tr key={mod.id}>
                  <td style={{ fontWeight: 600 }}>{mod.name}</td>
                  <td>{mod.topics.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
};

export default Syllabus;
