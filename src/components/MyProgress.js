import React, { useState } from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale } from 'chart.js';
import { useNavigate } from 'react-router-dom'; // Use useNavigate from react-router-dom
import './MyProgress.css';

// Register the necessary chart.js components
ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale);

const MyProgress = () => {
  const [selectedGoal, setSelectedGoal] = useState('Daily Calorie Intake');
  const navigate = useNavigate(); // Initialize useNavigate hook for navigation

  const progressData = {
    "Daily Calorie Intake": { current: 1500, goalTarget: 2000, percentage: 75 },
    "Water Intake (liters)": { current: 1.5, goalTarget: 2.0, percentage: 75 },
    "Steps Walked": { current: 8000, goalTarget: 10000, percentage: 80 },
    "Exercise (minutes)": { current: 30, goalTarget: 45, percentage: 67 },
  };

  // Determine progress bar color based on percentage
  const getProgressColor = (percentage) => {
    if (percentage >= 80) return '#4caf50'; // Green for good progress
    if (percentage >= 50) return '#f39c12'; // Yellow for moderate progress
    return '#e74c3c'; // Red for poor progress
  };

  // Pie chart data
  const getPieChartData = () => {
    return {
      labels: ['Completed', 'Remaining'],
      datasets: [
        {
          data: [
            progressData[selectedGoal].current,
            progressData[selectedGoal].goalTarget - progressData[selectedGoal].current,
          ],
          backgroundColor: ['#007bff', '#ff4136'], // Blue for completed, Red for remaining
        },
      ],
    };
  };

  // Back button handler to navigate to the User page
  const handleBackButtonClick = () => {
    navigate('/user'); // Use navigate to go to the '/user' route
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <nav>
          <ul>
            <li>
              <button onClick={handleBackButtonClick} className="back-button">
                &lt; Back
              </button>
            </li>
            {Object.keys(progressData).map((goal, index) => (
              <li key={index}>
                <button
                  onClick={() => setSelectedGoal(goal)}
                  className={selectedGoal === goal ? 'active' : ''}
                >
                  {goal}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header>
          <h1>My Progress - {selectedGoal}</h1>
        </header>
        <div className="progress-section">
          <div className="progress-item">
            <h3>{selectedGoal}</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${progressData[selectedGoal].percentage}%`,
                  backgroundColor: getProgressColor(progressData[selectedGoal].percentage),
                }}
              ></div>
            </div>
            <p>
              {progressData[selectedGoal].current} / {progressData[selectedGoal].goalTarget} ({progressData[selectedGoal].percentage}%)
            </p>

            {/* Pie Chart */}
            <div className="chart-container">
              <h4>Progress Overview</h4>
              <Pie data={getPieChartData()} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProgress;
