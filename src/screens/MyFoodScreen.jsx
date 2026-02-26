import MyRecipeCard from "../components/MyRecipeCard";
import { S, colors } from "../styles/theme";

/**
 * MyFoodScreen
 * Shows the "Add New Recipe" button and a list of the user's own recipes.
 * Props:
 *   myRecipes   – array of user-created recipe objects
 *   onAdd       – callback() to open the Add Recipe form
 *   onCardPress – callback(recipe)
 *   onEdit      – callback(recipe, event)
 *   onDelete    – callback(id, event)
 */
export default function MyFoodScreen({ myRecipes, onAdd, onCardPress, onEdit, onDelete }) {
  return (
    <div style={S.myFoodContainer}>
      {/* Add New Recipe button */}
      <button style={S.addBtn} onClick={onAdd}>
        ➕ Add New Recipe
      </button>

      {/* Empty state */}
      {myRecipes.length === 0 ? (
        <div style={S.emptyState}>
          <div style={{ fontSize: 60 }}>👨‍🍳</div>
          <p style={{ fontWeight: 800, fontSize: 18, color: colors.text }}>No recipes yet</p>
          <p>Add your first recipe to get started!</p>
        </div>
      ) : (
        <>
          <h3 style={{ ...S.sectionTitle, marginBottom: 14 }}>
            My Recipes ({myRecipes.length})
          </h3>

          {myRecipes.map((recipe) => (
            <MyRecipeCard
              key={recipe.id}
              recipe={recipe}
              onPress={() => onCardPress(recipe)}
              onEdit={(e) => onEdit(recipe, e)}
              onDelete={(e) => onDelete(recipe.id, e)}
            />
          ))}
        </>
      )}
    </div>
  );
}
