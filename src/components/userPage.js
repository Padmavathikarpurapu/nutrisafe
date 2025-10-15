import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './UserPage.css';

const User = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Perform any logout logic if necessary (e.g., clearing user data)
    navigate('/'); // Redirect to the home page
  };

  return (
    <div className="container">
      <header>
        <h1>"NUTRISAFE"</h1>
        <nav>
          <a href="/todays-plan">Today Plan</a>
          <a href="/diet-overview">Weekly diet overview</a>
          <a href="/nutrient-deficiency">Nutrient Deficiency Tracker</a>
          <a href="/my-progress">My Progress</a>
          <a href="/profile">Update Profile</a>
          <button onClick={handleLogout} className="logout-button">Logout</button> {/* Logout button */}
        </nav>
      </header>

      <div style={{ margin: '20px 0', textAlign: 'center' }}>
        <p>
          "Welcome to your personalized nutrition dashboard! Here, you can take charge of your dietary goals with comprehensive insights and tools designed to support a healthier you.

          Explore Today's Plan to stay aligned with your daily nutrient needs, track your Weekly Diet Overview to review past food choices, and check your Nutrient Deficiency Tracker to monitor any essential nutrients that may need a boost. Dive into My Food Analysis to understand the balance of proteins, carbohydrates, fats, and other nutrients in your meals, helping you make informed food choices daily.

          This dashboard is your gateway to a healthier lifestyle, one meal at a time. Remember, consistency is key-each small change leads to big results! Explore, track, and achieve your goals with NutriSafe, and let’s build your path to wellness together!"
          {/* Dashboard content */}
        </p>
      </div>

      <footer>
        &copy; 2024 Nutrisafe. All rights reserved.
      </footer>
    </div>
  );
};

export default User;
