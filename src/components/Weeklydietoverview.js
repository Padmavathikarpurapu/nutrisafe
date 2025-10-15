import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import './Weeklydietoverview.css'; // Optional: Create a CSS file for styling

const Weeklydietoverview = () => {
  const navigate = useNavigate(); // Initialize useNavigate

  // Sample data for weekly food intake
  const weeklyFoodIntake = [
    { day: 'Monday', breakfast: 'Oatmeal', lunch: 'Chicken Salad', dinner: 'Grilled Salmon', snacks: 'Fruit' },
    { day: 'Tuesday', breakfast: 'Smoothie', lunch: 'Turkey Sandwich', dinner: 'Pasta', snacks: 'Nuts' },
    { day: 'Wednesday', breakfast: 'Eggs and Toast', lunch: 'Quinoa Bowl', dinner: 'Stir-fried Veggies', snacks: 'Yogurt' },
    { day: 'Thursday', breakfast: 'Pancakes', lunch: 'Tuna Salad', dinner: 'Beef Stir Fry', snacks: 'Granola Bar' },
    { day: 'Friday', breakfast: 'Fruit Salad', lunch: 'Pizza', dinner: 'Shrimp Tacos', snacks: 'Chips' },
    { day: 'Saturday', breakfast: 'Bagel with Cream Cheese', lunch: 'Burrito Bowl', dinner: 'Chicken Alfredo', snacks: 'Popcorn' },
    { day: 'Sunday', breakfast: 'French Toast', lunch: 'BBQ Ribs', dinner: 'Veggie Pizza', snacks: 'Ice Cream' },
  ];

  return (
    <div className="container">
      <header>
        <h1>Weekly Diet Overview</h1>
      </header>
      <div className="analysis-section">
        <h2>Your Weekly Food Intake</h2>
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Breakfast</th>
              <th>Lunch</th>
              <th>Dinner</th>
              <th>Snacks</th>
            </tr>
          </thead>
          <tbody>
            {weeklyFoodIntake.map((entry, index) => (
              <tr key={index}>
                <td>{entry.day}</td>
                <td>{entry.breakfast}</td>
                <td>{entry.lunch}</td>
                <td>{entry.dinner}</td>
                <td>{entry.snacks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button onClick={() => navigate('/user')}>Back</button> {/* Back button */}
      <footer>
        &copy; 2024 Nutrisafe. All rights reserved.
      </footer>
    </div>
  );
};

export default Weeklydietoverview;
