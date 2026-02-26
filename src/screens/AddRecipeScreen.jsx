import { useRef } from "react";
import { S } from "../styles/theme";

/**
 * AddRecipeScreen
 * Form to create or edit a recipe.
 * Props:
 *   form          – { name, image, ingredients, instructions }
 *   isEditing     – boolean (true when editing an existing recipe)
 *   onFieldChange – callback(field, value)
 *   onSave        – callback()
 *   onBack        – callback()
 */
export default function AddRecipeScreen({ form, isEditing, onFieldChange, onSave, onBack }) {
  const fileInputRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onFieldChange("image", ev.target.result);
    reader.readAsDataURL(file);
  };

  const isHttpUrl =
    typeof form.image === "string" && form.image.startsWith("http");

  return (
    <div style={S.app}>
      {/* Header */}
      <div style={S.header}>
        <button style={S.backBtn} onClick={onBack}>← Back</button>
        <div>
          <p style={S.headerTitle}>{isEditing ? "Edit Recipe" : "Add New Recipe"}</p>
        </div>
      </div>

      {/* Form */}
      <div style={{ ...S.formContainer, overflowY: "auto", height: "calc(100vh - 80px)" }}>

        {/* Recipe Name */}
        <div style={S.inputGroup}>
          <label style={S.label}>Recipe Name *</label>
          <input
            style={S.input}
            placeholder="e.g. Mum's Pasta..."
            value={form.name}
            onChange={(e) => onFieldChange("name", e.target.value)}
          />
        </div>

        {/* Image Upload */}
        <div style={S.inputGroup}>
          <label style={S.label}>Recipe Image</label>
          <div style={S.imageUploadBox} onClick={() => fileInputRef.current.click()}>
            {form.image
              ? <img src={form.image} alt="preview" style={S.uploadedImg} />
              : <div>📷 Tap to upload image<br /><small>or paste URL below</small></div>
            }
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <input
            style={{ ...S.input, marginTop: 8 }}
            placeholder="Or paste image URL..."
            value={isHttpUrl ? form.image : ""}
            onChange={(e) => onFieldChange("image", e.target.value)}
          />
        </div>

        {/* Ingredients */}
        <div style={S.inputGroup}>
          <label style={S.label}>Ingredients (one per line)</label>
          <textarea
            style={S.textarea}
            placeholder={"2 cups flour\n1 tsp salt\n..."}
            value={form.ingredients}
            onChange={(e) => onFieldChange("ingredients", e.target.value)}
          />
        </div>

        {/* Instructions */}
        <div style={S.inputGroup}>
          <label style={S.label}>Step-by-step Instructions (one per line)</label>
          <textarea
            style={S.textarea}
            placeholder={"Mix dry ingredients\nAdd wet ingredients\n..."}
            value={form.instructions}
            onChange={(e) => onFieldChange("instructions", e.target.value)}
          />
        </div>

        <button style={S.saveBtn} onClick={onSave}>✅ Save Recipe</button>
      </div>
    </div>
  );
}
