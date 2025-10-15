import React from 'react';
import './TodayPlan.css';

const TodayPlan = () => {
  return (
    <div className="container">
      <header>
        <h1>Today's Plan</h1>
        <nav>
          <a href="/todays-plan">Today's Plan</a>
          <a href="/diet-overview">Weeklydietoverview</a>
          <a href="/nutrient-deficiency">Nutrient Deficiency Tracker</a>
          <a href="/my-progress">My Progress</a>
          <a href="/profile">My Profile</a>
        </nav>
      </header>

      <div className="plan-section">
        <h2>Your Meal Plan for Today</h2>
        <div className="meal">
          <h3>Breakfast</h3>
          <p>Oatmeal with fruits and nuts</p>
        </div>
        <div className="meal">
          <h3>Lunch</h3>
          <p>Grilled chicken salad with vinaigrette</p>
        </div>
        <div className="meal">
          <h3>Snacks</h3>
          <p>Greek yogurt and a handful of almonds</p>
        </div>
        <div className="meal">
          <h3>Dinner</h3>
          <p>Salmon with quinoa and steamed broccoli</p>
        </div>
        
      </div>

      <footer>
        &copy; 2024 Nutrisafe. All rights reserved.
      </footer>
    </div>
  );
};

export default TodayPlan;
