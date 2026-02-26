import { S } from "../styles/theme";

export default function MyRecipeCard({ recipe, onPress, onEdit, onDelete }) {
  return (
    <div style={S.myRecipeCard} onClick={onPress}>
      <img src={recipe.image} alt={recipe.name} style={S.myRecipeImg} />

      <div style={{ flex: 1 }}>
        <p style={S.myRecipeName}>{recipe.name}</p>
        <p style={S.myRecipeMeta}>
          👥 {recipe.servings} servings · 🔥 {recipe.calories} cal
        </p>

        <div style={S.myRecipeActions}>
          <button style={S.editBtn} onClick={onEdit}>✏️ Edit</button>
          <button style={S.deleteBtn} onClick={onDelete}>🗑️ Delete</button>
        </div>
      </div>
    </div>
  );
}
