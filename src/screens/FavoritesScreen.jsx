import RecipeCard from "../components/RecipeCard";
import { S, colors } from "../styles/theme";

/**
 * FavoritesScreen
 * Shows all favorited recipes in the same grid layout as FeedScreen.
 * Props:
 *   recipes      – array of favorited recipe objects
 *   favorites    – array of favorited ids (always includes each recipe.id here)
 *   onCardPress  – callback(recipe)
 *   onToggleFav  – callback(id, event)
 */
export default function FavoritesScreen({ recipes, favorites, onCardPress, onToggleFav }) {
  if (recipes.length === 0) {
    return (
      <div style={S.emptyState}>
        <div style={{ fontSize: 60, marginBottom: 12 }}>❤️</div>
        <p style={{ fontWeight: 800, fontSize: 18, color: colors.text }}>No favorites yet</p>
        <p>Tap the heart icon on any recipe to save it here!</p>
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
