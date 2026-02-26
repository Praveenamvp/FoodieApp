import { CATEGORIES } from "../data/recipes";
import { S } from "../styles/theme";


export default function CategoryBar({ selected, onChange }) {
  return (
    <div style={S.catBar}>
      {CATEGORIES.filter((c) => c.id !== "myfood").map((cat) => (
        <button
          key={cat.id}
          style={S.catChip(selected === cat.id)}
          onClick={() => onChange(cat.id)}
        >
          {cat.emoji} {cat.name}
        </button>
      ))}
    </div>
  );
}
