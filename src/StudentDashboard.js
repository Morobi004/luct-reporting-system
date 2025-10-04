import React from 'react';
import MonitoringView from './MonitoringView';
import RatingForm from './RatingForm';

const StudentDashboard = () => {
  return (
    <div className="container mt-4">
      <h2>Welcome to Your Dashboard</h2>
      <MonitoringView />
      <RatingForm />
    </div>
  );
};

export default StudentDashboard;
