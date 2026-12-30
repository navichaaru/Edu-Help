import React from "react";
import ActivityCard from "./ActivityCard.jsx";
import { SvgIcon, PictureArt } from "../ui/Illustration.jsx";

const HOME_ACTIVITIES = [
  {
    id: "letters",
    label: "Letters",
    cardClassName: "card-letters",
    artwork: (
      <>
        <span className="home-art-badge badge-a">A</span>
        <span className="home-art-badge badge-b">B</span>
        <span className="home-art-badge badge-c">C</span>
      </>
    )
  },
  {
    id: "numbers",
    label: "Numbers (1–50)",
    cardClassName: "card-numbers",
    artwork: (
      <>
        <span className="home-art-num">1 · 50</span>
        <div className="home-art-stars">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 40 40">
              <path d="M20 4 L24.5 14 L35 15 L27 22.5 L29.5 33 L20 27.5 L10.5 33 L13 22.5 L5 15 L15.5 14 Z" fill="#FFB703" />
            </svg>
          ))}
        </div>
      </>
    )
  },
  {
    id: "shapes",
    label: "Shapes",
    cardClassName: "card-shapes",
    artClassName: "home-art-shapes",
    artwork: (
      <svg viewBox="0 0 150 90">
        <circle cx="34" cy="48" r="24" fill="#E65F5C" />
        <polygon points="78,18 106,72 50,72" fill="#3E9C67" />
        <rect x="102" y="28" width="38" height="38" rx="8" fill="#3B82C4" />
      </svg>
    )
  },
  {
    id: "match",
    label: "Match Lines",
    cardClassName: "card-match",
    artClassName: "home-art-shapes",
    artwork: (
      <svg viewBox="0 0 150 90">
        <circle cx="28" cy="24" r="14" fill="#E65F5C" />
        <circle cx="122" cy="66" r="14" fill="#E65F5C" />
        <line x1="42" y1="28" x2="108" y2="62" stroke="#E65F5C" strokeWidth="7" strokeLinecap="round" />
        <rect x="14" y="54" width="28" height="28" rx="7" fill="#3B82C4" />
        <rect x="108" y="10" width="28" height="28" rx="7" fill="#3B82C4" />
        <line x1="42" y1="64" x2="108" y2="26" stroke="#3B82C4" strokeWidth="7" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: "memory",
    label: "Memory Flip",
    cardClassName: "card-memory",
    artClassName: "home-art-shapes",
    artwork: (
      <svg viewBox="0 0 150 90">
        <rect x="18" y="14" width="48" height="62" rx="12" fill="#8B5CF6" />
        <text x="42" y="55" textAnchor="middle" fill="#FFD13B" fontSize="30" fontWeight="900">★</text>
        <rect x="84" y="14" width="48" height="62" rx="12" fill="#FFFFFF" stroke="#8B5CF6" strokeWidth="5" />
        <circle cx="108" cy="45" r="15" fill="#F472B6" />
      </svg>
    )
  },
  {
    id: "odd",
    label: "Odd One Out",
    cardClassName: "card-odd",
    artClassName: "home-art-shapes",
    artwork: (
      <svg viewBox="0 0 150 90">
        <circle cx="30" cy="48" r="20" fill="#4CAF6A" />
        <circle cx="75" cy="48" r="20" fill="#4CAF6A" />
        <path d="M122 26 L127 40 L142 42 L131 52 L134 67 L122 59 L110 67 L113 52 L102 42 L117 40 Z" fill="#F59E0B" />
      </svg>
    )
  },
  {
    id: "draw",
    label: "Free Draw",
    cardClassName: "card-draw",
    artClassName: "home-art-draw",
    artwork: (
      <svg viewBox="0 0 150 90">
        <path d="M18 66 Q45 20 75 56 T132 40" stroke="#8B5CF6" strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d="M24 76 Q58 46 90 70 T132 62" stroke="#F78C2B" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="34" cy="30" r="10" fill="#E65F5C" />
        <circle cx="62" cy="24" r="10" fill="#FFD13B" />
        <circle cx="92" cy="26" r="10" fill="#3E9C67" />
      </svg>
    )
  },
  {
    id: "colors",
    label: "Colors",
    cardClassName: "card-colors",
    artClassName: "home-art-icon",
    artwork: <SvgIcon name="color_red" />
  },
  {
    id: "body",
    label: "Body Parts",
    cardClassName: "card-body",
    artClassName: "home-art-icon",
    artwork: <SvgIcon name="hand" />
  },
  {
    id: "animals",
    label: "Animals",
    cardClassName: "card-animals",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🦁" icon="lion" size="home" />
  },
  {
    id: "vehicles",
    label: "Vehicles",
    cardClassName: "card-vehicles",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🚗" icon="car" size="home" />
  },
  {
    id: "birds",
    label: "Birds",
    cardClassName: "card-birds",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🦜" icon="parrot" size="home" />
  },
  {
    id: "fruits",
    label: "Fruits",
    cardClassName: "card-fruits",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🍎" icon="apple" size="home" />
  },
  {
    id: "vegetables",
    label: "Vegetables",
    cardClassName: "card-vegetables",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🥕" icon="carrot" size="home" />
  },
  {
    id: "weather",
    label: "Weather",
    cardClassName: "card-weather",
    artClassName: "home-art-icon",
    artwork: <SvgIcon name="rainbow" />
  },
  {
    id: "food",
    label: "Food & Snacks",
    cardClassName: "card-food",
    artClassName: "home-art-icon",
    artwork: <SvgIcon name="cake" />
  },
  {
    id: "misty",
    label: "Misty Window",
    cardClassName: "card-misty",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🌫️" icon="cloud" size="home" />
  },
  {
    id: "peekaboo",
    label: "Peekaboo House",
    cardClassName: "card-peekaboo",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🏡" icon="house" size="home" />
  },
  {
    id: "xylophone",
    label: "Xylophone",
    cardClassName: "card-xylophone",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🎵" icon="xylophone" size="home" />
  },
  {
    id: "baskets",
    label: "Color Baskets",
    cardClassName: "card-baskets",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="🧺" icon="color_red" size="home" />
  },
  {
    id: "playground",
    label: "Tap Anywhere",
    cardClassName: "card-playground",
    artClassName: "home-art-icon",
    artwork: <PictureArt picture="✨" icon="star" size="home" />
  }
];

export default function HomeView({ onSelectActivity }) {
  return (
    <section id="view-home" className="view view-home active" aria-label="Choose an activity">
      <div className="home-intro">
        <h2 className="home-title">Let’s Play &amp; Learn!</h2>
        <p className="home-subtitle">Tap a picture to start exploring</p>
      </div>

      <div className="home-grid">
        {HOME_ACTIVITIES.map((activity) => (
          <ActivityCard key={activity.id} {...activity} onSelect={onSelectActivity} />
        ))}
      </div>
    </section>
  );
}
