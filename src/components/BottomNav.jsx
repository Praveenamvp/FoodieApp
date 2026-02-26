import { S } from "../styles/theme";

const NAV_ITEMS = [
  { id: "feed",      label: "Feed",      icon: "🏠" },
  { id: "favorites", label: "Favorites", icon: "❤️" },
  { id: "myfood",    label: "My Food",   icon: "👨‍🍳" },
];


export default function BottomNav({ tab, onChange }) {
  return (
    <div style={S.navBar}>
      {NAV_ITEMS.map(({ id, label, icon }) => (
        <button key={id} style={S.navItem(tab === id)} onClick={() => onChange(id)}>
          <span style={{ fontSize: 22 }}>{icon}</span>
          {label}
        </button>
      ))}
    </div>
  );
}
