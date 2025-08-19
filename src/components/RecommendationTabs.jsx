
const tabs = [
  { key: "performance", label: "Performance", emoji: "📋" },
  { key: "efficiency", label: "Efficiency", emoji: "⚙️" },
  { key: "greenit", label: "Green IT", emoji: "🌱" },
  { key: "design", label: "Architecture", emoji: "🏛️" },
  { key: "summary", label: "Summary", emoji: "📄" },
];

export default function RecommendationTabs({ activeTab, setActiveTab }) {
  return (
    <ul className="nav nav-tabs border-0" style={{background: "transparent"}}>
      {tabs.map(tab => (
        <li className="nav-item" key={tab.key}>
          <button
            className={`nav-link d-flex align-items-center ${activeTab === tab.key ? "active text-orange" : ""}`}
            style={{
              border: "none",
              background: "none",
              fontWeight: "bold",
              color: activeTab === tab.key ? "#ff7900" : undefined,
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            <span style={{fontSize: "1.1em", marginRight: 6}}>{tab.emoji}</span>
            {tab.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
