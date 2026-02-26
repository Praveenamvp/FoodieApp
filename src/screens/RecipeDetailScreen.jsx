import { S, colors } from "../styles/theme";

/**
 * RecipeDetailScreen
 * Full-screen recipe detail view.
 * Props:
 *   recipe       – recipe object
 *   isFavorited  – boolean
 *   onBack       – callback()
 *   onToggleFav  – callback(e)
 */
export default function RecipeDetailScreen({ recipe, isFavorited, onBack, onToggleFav }) {
  return (
    <div style={{ paddingBottom: 70 }}>
      {/* Hero image with overlay buttons */}
      <div style={{ position: "relative" }}>
        <img src={recipe.image} alt={recipe.name} style={S.detailImg} />

        <button
          style={{ ...S.backBtn, position: "absolute", top: 16, left: 16, background: "rgba(0,0,0,0.4)" }}
          onClick={onBack}
        >
          ← Back
        </button>

        <button
          style={{ ...S.heartBtn(isFavorited), position: "absolute", top: 16, right: 16, width: 40, height: 40 }}
          onClick={onToggleFav}
        >
          {isFavorited ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Body */}
      <div style={S.detailBody}>
        <h1 style={S.detailName}>{recipe.name}</h1>

        {/* Quick-stats badges */}
        <div style={S.metaRow}>
          <span style={S.metaBadge(colors.primary)}>⏱ {recipe.prepTime}</span>
          <span style={S.metaBadge(colors.green)}>👥 {recipe.servings} servings</span>
          <span style={S.metaBadge("#E17055")}>🔥 {recipe.calories} cal</span>
          <span style={S.metaBadge(colors.yellow)}>⭐ {recipe.difficulty}</span>
        </div>

        {/* Ingredients */}
        <h3 style={S.sectionTitle}>🥕 Ingredients</h3>
        {recipe.ingredients.map((ing, i) => (
          <div key={i} style={S.ingredientItem}>
            <span
              style={{ width: 8, height: 8, borderRadius: "50%", background: colors.primary, flexShrink: 0 }}
            />
            {ing}
          </div>
        ))}

        {/* Instructions */}
        <h3 style={{ ...S.sectionTitle, marginTop: 20 }}>📋 Instructions</h3>
        {recipe.instructions.map((step, i) => (
          <div key={i} style={S.stepItem}>
            <div style={S.stepNum}>{i + 1}</div>
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
