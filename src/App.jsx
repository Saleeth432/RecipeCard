import React from 'react';
import RecipeCard from './assets/RecipeCard';
import './App.css';

const recipes = [
  {
    name: 'Spaghetti Carbonara',
    cookingTime: 20,
    difficulty: 'Easy',
    description: 'Perfect creamy pasta with eggs and bacon.',
    image: 'https://via.placeholder.com/300x200?text=Spaghetti',
    ingredients: ['Pasta', 'Eggs', 'Bacon', 'Cheese'],
    dietaryTags: ['Vegetarian'],
  },
  {
    name: 'Quinoa Salad',
    cookingTime: 15,
    difficulty: 'Medium',
    description: 'Healthy and filling quinoa bowl.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
  },
  {
    name: 'Chocolate Cake',
    cookingTime: 60,
    difficulty: 'Hard',
    description: 'Rich and decadent chocolate dessert.',
    image: 'https://via.placeholder.com/300x200?text=Cake',
    ingredients: ['Flour', 'Cocoa', 'Sugar'],
    dietaryTags: ['Vegetarian'],
  },
  {
    name: 'Grilled Cheese Sandwich',
    cookingTime: 10,
    difficulty: 'Easy',
    description: 'Crispy golden bread with melted cheese.',
    image: '',
  },
  {
    name: 'Vegan Tacos',
    cookingTime: 25,
    difficulty: 'Medium',
    description: 'Tasty tacos made with plant-based fillings.',
    image: 'https://via.placeholder.com/300x200?text=Tacos',
    ingredients: ['Tortilla', 'Beans', 'Lettuce'],
    dietaryTags: ['Vegan'],
  },
];

function App() {
  return (
    <div className="App">
      <h1>Recipe Cards</h1>
      <div className="card-container">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
