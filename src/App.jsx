import { useState } from "react";

// Data
import { SEED_RECIPES } from "./data/recipes";

// Styles
import { S } from "./styles/theme";

// Components
import AppHeader       from "./components/AppHeader";
import BottomNav       from "./components/BottomNav";
import CategoryBar     from "./components/CategoryBar";

// Screens
import FeedScreen         from "./screens/FeedScreen";
import FavoritesScreen    from "./screens/FavoritesScreen";
import MyFoodScreen       from "./screens/MyFoodScreen";
import RecipeDetailScreen from "./screens/RecipeDetailScreen";
import AddRecipeScreen    from "./screens/AddRecipeScreen";

// ─── Constants ────────────────────────────────────────────────────────────────
const EMPTY_FORM = { name: "", image: "", ingredients: "", instructions: "" };
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&q=80";

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  // Navigation state
  const [tab, setTab]             = useState("feed");       // feed | favorites | myfood
  const [screen, setScreen]       = useState("main");       // main | detail | addrecipe
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Data state
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [favorites, setFavorites] = useState([]);
  const [myRecipes, setMyRecipes] = useState([]);

  // Form state
  const [form, setForm]               = useState(EMPTY_FORM);
  const [editingRecipe, setEditingRecipe] = useState(null);

  // ── Derived data ────────────────────────────────────────────────────────────
  const feedRecipes = SEED_RECIPES.filter(
    (r) => selectedCategory === "all" || r.category === selectedCategory
  );

  const favRecipes = [...SEED_RECIPES, ...myRecipes].filter((r) =>
    favorites.includes(r.id)
  );

  // ── Handlers ────────────────────────────────────────────────────────────────
  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const openRecipe = (recipe) => {
    setSelectedRecipe(recipe);
    setScreen("detail");
  };

  const goBack = () => {
    setScreen("main");
    setSelectedRecipe(null);
    setEditingRecipe(null);
  };

  const openAddRecipe = () => {
    setEditingRecipe(null);
    setForm(EMPTY_FORM);
    setScreen("addrecipe");
  };

  const openEditRecipe = (recipe, e) => {
    e.stopPropagation();
    setEditingRecipe(recipe);
    setForm({
      name:         recipe.name,
      image:        recipe.image,
      ingredients:  recipe.ingredients.join("\n"),
      instructions: recipe.instructions.join("\n"),
    });
    setScreen("addrecipe");
  };

  const handleFieldChange = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSaveRecipe = () => {
    if (!form.name.trim()) {
      alert("Please enter a recipe name");
      return;
    }

    const recipe = {
      id:           editingRecipe ? editingRecipe.id : Date.now(),
      name:         form.name,
      image:        form.image || DEFAULT_IMAGE,
      ingredients:  form.ingredients.split("\n").filter(Boolean),
      instructions: form.instructions.split("\n").filter(Boolean),
      prepTime:     "20 min",
      servings:     2,
      calories:     300,
      difficulty:   "Medium",
      category:     "myfood",
      isCustom:     true,
    };

    if (editingRecipe) {
      setMyRecipes((prev) => prev.map((r) => (r.id === recipe.id ? recipe : r)));
    } else {
      setMyRecipes((prev) => [...prev, recipe]);
    }

    setForm(EMPTY_FORM);
    setEditingRecipe(null);
    setScreen("main");
    setTab("myfood");
  };

  const handleDeleteRecipe = (id, e) => {
    e.stopPropagation();
    if (window.confirm("Delete this recipe?")) {
      setMyRecipes((prev) => prev.filter((r) => r.id !== id));
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  // Add / Edit Recipe screen
  if (screen === "addrecipe") {
    return (
      <AddRecipeScreen
        form={form}
        isEditing={!!editingRecipe}
        onFieldChange={handleFieldChange}
        onSave={handleSaveRecipe}
        onBack={goBack}
      />
    );
  }

  // Recipe detail screen
  if (screen === "detail" && selectedRecipe) {
    return (
      <div style={S.app}>
        <RecipeDetailScreen
          recipe={selectedRecipe}
          isFavorited={favorites.includes(selectedRecipe.id)}
          onBack={goBack}
          onToggleFav={(e) => toggleFavorite(selectedRecipe.id, e)}
        />
      </div>
    );
  }

  // Main tabbed screen
  return (
    <div style={S.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      <AppHeader tab={tab} />

      {/* Category bar only on Feed tab */}
      {tab === "feed" && (
        <CategoryBar selected={selectedCategory} onChange={setSelectedCategory} />
      )}

      {/* Scrollable content area */}
      <div style={{ paddingBottom: 70, overflowY: "auto", height: "calc(100vh - 130px)" }}>
        {tab === "feed" && (
          <FeedScreen
            recipes={feedRecipes}
            favorites={favorites}
            onCardPress={openRecipe}
            onToggleFav={toggleFavorite}
          />
        )}

        {tab === "favorites" && (
          <FavoritesScreen
            recipes={favRecipes}
            favorites={favorites}
            onCardPress={openRecipe}
            onToggleFav={toggleFavorite}
          />
        )}

        {tab === "myfood" && (
          <MyFoodScreen
            myRecipes={myRecipes}
            onAdd={openAddRecipe}
            onCardPress={openRecipe}
            onEdit={openEditRecipe}
            onDelete={handleDeleteRecipe}
          />
        )}
      </div>

      <BottomNav tab={tab} onChange={setTab} />
    </div>
  );
}
