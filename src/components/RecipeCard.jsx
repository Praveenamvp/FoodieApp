import { S, colors } from "../styles/theme";


export default function RecipeCard({ recipe, isFavorited, onPress, onToggleFav }) {
  return (
    <div style={S.recipeCard} onClick={onPress}>
      <img src={recipe.image} alt={recipe.name} style={S.recipeImg} />

      <button style={S.heartBtn(isFavorited)} onClick={onToggleFav}>
        {isFavorited ? "❤️" : "🤍"}
      </button>

      <div style={S.recipeCardBody}>
        <p style={S.recipeCardName}>{recipe.name}</p>
        <p style={S.recipeCardMeta}>⏱ {recipe.prepTime} · 🔥 {recipe.calories} cal</p>
      </div>
    </div>
  );
}
