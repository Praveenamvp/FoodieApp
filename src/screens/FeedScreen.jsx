import RecipeCard from "../components/RecipeCard";
import { S } from "../styles/theme";

/**
 * FeedScreen
 * Displays a grid of recipe cards filtered by category.
 * Props:
 *   recipes      – filtered recipe array
 *   favorites    – array of favorited recipe ids
 *   onCardPress  – callback(recipe)
 *   onToggleFav  – callback(id, event)
 */
export default function FeedScreen({ recipes, favorites, onCardPress, onToggleFav }) {
  if (recipes.length === 0) {
    return (
      <div style={S.emptyState}>
        <div style={{ fontSize: 48 }}>🔍</div>
        <p>No recipes in this category</p>
      </div>
    );
  }

  return (
    <div style={S.feedGrid}>
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorited={favorites.includes(recipe.id)}
          onPress={() => onCardPress(recipe)}
          onToggleFav={(e) => onToggleFav(recipe.id, e)}
        />
      ))}
    </div>
  );
}
