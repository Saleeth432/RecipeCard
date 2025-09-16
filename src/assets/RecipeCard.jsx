import React from 'react';
import './RecipeCard.css';

function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = [],
}) {
  const getDifficultyClass = (level) => {
    switch (level.toLowerCase()) {
      case 'easy':
        return 'difficulty-easy';
      case 'medium':
        return 'difficulty-medium';
      case 'hard':
        return 'difficulty-hard';
      default:
        return '';
    }
  };

  return (
    <div className="recipe-card">
      <img
        src={image || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={name}
        className="recipe-image"
      />

      <h2>{name}</h2>
      <p><strong>Cooking Time:</strong> {cookingTime} mins</p>
      <p className={getDifficultyClass(difficulty)}>
        <strong>Difficulty:</strong> {difficulty}
      </p>
      <p>{description}</p>

      {dietaryTags.length > 0 && (
        <div className="tags">
          {dietaryTags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {ingredients.length > 0 && (
        <div className="ingredients">
          <strong>Ingredients:</strong> {ingredients.join(', ')}
        </div>
      )}
    </div>
  );
}

export default RecipeCard;
