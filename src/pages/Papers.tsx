import React from 'react';
import { samplePapers } from '../data/mockData';
import { Download } from 'lucide-react';

const Papers = () => {
  return (
    <div className="container">
      <h1 className="section-title">Sample Question Papers</h1>
      <table className="data-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Year</th>
            <th>Type</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {samplePapers.map((paper) => (
            <tr key={paper.id}>
              <td style={{ fontWeight: 600 }}>{paper.subject}</td>
              <td>{paper.year}</td>
              <td>{paper.type}</td>
              <td>
                <button className="btn" style={{ background: '#f1f5f9', fontSize: '0.875rem' }}>
                  <Download size={16} />
                  Download PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Papers;
