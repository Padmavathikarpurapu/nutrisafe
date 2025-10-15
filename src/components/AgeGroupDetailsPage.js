import React from 'react';
import { useParams } from 'react-router-dom';
import './AgeGroupDetailsPage.css';

const ageGroupDetails = {
  '0-2': {
    title: '0-2 Years (Infants)',
    eat: [
      'Breast milk or formula',
      'Iron-rich cereals',
      'Pureed vegetables and fruits'
    ],
    avoid: [
      'Avoid honey',
      'Choking hazards like whole grapes'
    ],
    consequences: [
      'Inadequate nutrition can lead to developmental delays',
      'Weakened immunity'
    ],
    precautions: [
      'Always ensure that breast milk/formula is given in the right quantities and quality'
    ],
    symptoms: [
      'Watch for signs of malnutrition like low weight gain or failure to thrive'
    ],
    advantages: [
      'Proper nutrition aids in optimal brain and physical development'
    ],
    routineDiet: [
      'Morning: Breast milk/formula',
      'Midday: Iron-rich cereals',
      'Evening: Soft pureed vegetables/fruits'
    ],
    imageUrl: 'https://img.freepik.com/premium-photo/photo-cute-baby-with-bow-ring_195643-2378.jpg'  // Image URL
  },
  '3-5': {
    title: '3-5 Years (Toddlers)',
    eat: [
      'Milk',
      'Whole grains',
      'Fruits',
      'Vegetables',
      'Lean meats',
      'Eggs',
      'Healthy fats'
    ],
    avoid: [
      'Avoid sugary snacks',
      'Processed foods'
    ],
    consequences: [
      'Lack of essential nutrients can affect growth and immune function'
    ],
    precautions: [
      'Ensure a variety of foods for a balanced diet'
    ],
    symptoms: [
      'Monitor for signs of poor growth, irritability, or picky eating'
    ],
    advantages: [
      'Helps in building strong bones, muscles, and cognitive abilities'
    ],
    routineDiet: [
      'Morning: Whole grain cereal',
      'Midday: Lean protein with vegetables',
      'Evening: Milk and fruits'
    ],
    imageUrl: 'https://media.istockphoto.com/id/491279494/photo/happiness-baby-in-nature.jpg?s=612x612&w=0&k=20&c=mR_R8ClysyU7uAUCj_EfM-kXz4j9_i36Yi23php2Zw0='  // Image URL
  },
  '6-12': {
    title: '6-12 Years (Children)',
    eat: [
      'Whole grains',
      'Vegetables',
      'Fruits',
      'Lean meats',
      'Fish',
      'Legumes',
      'Nuts',
      'Dairy products',
      'Healthy fats'
    ],
    avoid: [
      'Limit sugary drinks',
      'High-calorie snacks'
    ],
    consequences: [
      'Nutrient deficiencies can affect growth, immunity, and school performance'
    ],
    precautions: [
      'Maintain balanced meals and avoid skipping meals'
    ],
    symptoms: [
      'Signs of poor nutrition may include fatigue, weakness, and difficulty concentrating'
    ],
    advantages: [
      'Proper nutrition supports physical growth, cognitive development, and a strong immune system'
    ],
    routineDiet: [
      'Morning: Whole grain oatmeal',
      'Midday: Grilled chicken with veggies',
      'Evening: Fruits and yogurt'
    ],
    imageUrl: 'https://th.bing.com/th/id/OIP.7hD0sBjqvVOVSTKh6RQYOAHaEp?rs=1&pid=ImgDetMain'  // Image URL
  },
  '13-18': {
    title: '13-18 Years (Adolescents)',
    eat: [
      'A balanced diet with whole grains',
      'Lean proteins',
      'Fruits',
      'Vegetables',
      'Dairy',
      'Healthy fats'
    ],
    avoid: [
      'Limit junk food',
      'Sugary drinks',
      'Excessive fast food'
    ],
    consequences: [
      'Poor nutrition during adolescence can affect growth, mental health, and overall well-being'
    ],
    precautions: [
      'Encourage regular meals and healthy snacks'
    ],
    symptoms: [
      'Watch for signs of fatigue, mood swings, or weight changes'
    ],
    advantages: [
      'Good nutrition during adolescence supports bone health, energy, and cognitive abilities'
    ],
    routineDiet: [
      'Morning: Scrambled eggs with vegetables',
      'Midday: Whole grain sandwich with lean protein',
      'Evening: Salad with grilled chicken'
    ],
    imageUrl: 'https://resize.prod.docfr.doc-media.fr/rcrop/480,280,center-middle/ext/eac4ff34/content/2022/7/3/des-ados-en-pleine-forme-f8f3e4f3ed5e932a.jpeg'  // Image URL
  },
  '19-30': {
    title: '19-30 Years (Young Adults)',
    eat: [
      'Whole grains',
      'Lean proteins',
      'Healthy fats',
      'Vegetables',
      'Fruits',
      'Low-fat dairy'
    ],
    avoid: [
      'Avoid processed foods high in sugar and unhealthy fats'
    ],
    consequences: [
      'Inadequate nutrients can lead to fatigue, poor muscle development, and long-term health problems'
    ],
    precautions: [
      'Ensure a balanced intake of macronutrients and micronutrients'
    ],
    symptoms: [
      'Watch for signs of low energy, weight gain, or stress'
    ],
    advantages: [
      'Supports muscle growth, energy, and overall health'
    ],
    routineDiet: [
      'Morning: Oatmeal with fruits',
      'Midday: Lean meat with vegetables',
      'Evening: Salad with healthy fats'
    ],
    imageUrl: 'https://media.istockphoto.com/id/1278978403/photo/teenager-friends-sitting-together-and-laughing.jpg?s=612x612&w=0&k=20&c=YRk7DDiyU5PeHeQ77fJw9kXMAN4qbo5HIVrcJ5A1WN0='  // Image URL
  },
  '31-50': {
    title: '31-50 Years (Adults)',
    eat: [
      'Lean proteins',
      'Vegetables',
      'Fruits',
      'Whole grains',
      'Low-fat dairy',
      'Emphasis on heart health'
    ],
    avoid: [
      'Limit high-fat, high-sugar foods to prevent chronic diseases'
    ],
    consequences: [
      'Poor nutrition can lead to weight gain, increased risk of heart disease, and diabetes'
    ],
    precautions: [
      'Monitor intake of sodium and unhealthy fats to prevent hypertension'
    ],
    symptoms: [
      'Watch for signs of fatigue, high blood pressure, or weight gain'
    ],
    advantages: [
      'Maintains energy levels, supports heart health, and prevents chronic diseases'
    ],
    routineDiet: [
      'Morning: Whole grain toast with eggs',
      'Midday: Grilled chicken with veggies',
      'Evening: Salad with lean protein'
    ],
    imageUrl: 'https://thumbs.dreamstime.com/b/happy-seniors-summer-outing-happy-seniors-group-as-friends-tour-summer-nature-155511945.jpg'  // Image URL
  },
};

function AgeGroupDetailsPage() {
  const { ageGroupKey } = useParams();  // Get the age group from the route params
  const details = ageGroupDetails[ageGroupKey];

  return (
    <div className="age-group-details-page">
      <h2>{details.title}</h2>
      <img src={details.imageUrl} alt={details.title} className="age-group-image" />
      <h3>What to Eat:</h3>
      <ul>
        {details.eat.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>What to Avoid:</h3>
      <ul>
        {details.avoid.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>Consequences of Poor Nutrition:</h3>
      <ul>
        {details.consequences.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>Precautions:</h3>
      <ul>
        {details.precautions.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>Symptoms of Poor Nutrition:</h3>
      <ul>
        {details.symptoms.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>Advantages of Proper Nutrition:</h3>
      <ul>
        {details.advantages.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
      <h3>Routine Diet for the Day:</h3>
      <ul>
        {details.routineDiet.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    </div>
  );
}

export default AgeGroupDetailsPage;
