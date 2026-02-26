import { S } from "../styles/theme";


export default function AppHeader({ tab }) {
  const subtitles = {
    feed:      "Discover recipes",
    favorites: "Your favorites",
    myfood:    "My kitchen",
  };

  return (
    <div style={S.header}>
      <div>
        <p style={S.headerTitle}>🍴 Foodie</p>
        <p style={S.headerSub}>{subtitles[tab]}</p>
      </div>
    </div>
  );
}
