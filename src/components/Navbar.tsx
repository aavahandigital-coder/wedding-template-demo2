"use client";

import { AppStage } from "../app/page";

interface NavbarProps {
  active: AppStage;
  onNavigate: (stage: AppStage) => void;
}

const navItems: { label: string; stage: AppStage; icon?: string }[] = [
  { label: "Home", stage: "home", icon: "⌂" },
  { label: "Our Story", stage: "story" },
  { label: "Family Blessings", stage: "family" },
  { label: "Wedding Timeline", stage: "timeline" },
  { label: "Rituals", stage: "rituals" },
  { label: "Memories", stage: "gallery" },
];

export default function Navbar({ active, onNavigate }: NavbarProps) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: "rgba(253,246,236,0.97)",
        borderBottom: "1px solid #E8D5A3",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
          position: "relative",
        }}
      >
        {/* Left nav items */}
        <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
          {navItems.slice(0, 3).map((item) => (
            <NavItem
              key={item.stage}
              item={item}
              active={active === item.stage}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Center logo */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            cursor: "pointer",
          }}
          onClick={() => onNavigate("home")}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              border: "2px solid #C9A84C",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "#FDF6EC",
              boxShadow: "0 2px 12px rgba(201,168,76,0.3)",
            }}
          >
            <span
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "22px",
                color: "#8B1A3C",
                lineHeight: 1,
              }}
            >
              R
            </span>
            <div
              style={{
                width: "30px",
                height: "1px",
                background: "#C9A84C",
                margin: "2px 0",
              }}
            />
            <span
              style={{
                fontFamily: "'Great Vibes', cursive",
                fontSize: "22px",
                color: "#8B1A3C",
                lineHeight: 1,
              }}
            >
              A
            </span>
          </div>
        </div>

        {/* Right nav items */}
        <div style={{ display: "flex", gap: "28px", alignItems: "center" }}>
          {navItems.slice(3).map((item) => (
            <NavItem
              key={item.stage}
              item={item}
              active={active === item.stage}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>

      {/* Mobile nav */}
      <MobileNav active={active} onNavigate={onNavigate} />
    </nav>
  );
}

function NavItem({
  item,
  active,
  onNavigate,
}: {
  item: { label: string; stage: AppStage; icon?: string };
  active: boolean;
  onNavigate: (stage: AppStage) => void;
}) {
  return (
    <button
      onClick={() => onNavigate(item.stage)}
      style={{
        background: "none",
        border: "none",
        cursor: "pointer",
        fontFamily: "'Cinzel', serif",
        fontSize: "11px",
        letterSpacing: "0.08em",
        color: active ? "#8B1A3C" : "#5C3D2E",
        fontWeight: active ? 600 : 400,
        padding: "4px 2px",
        position: "relative",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {item.icon && (
        <span style={{ marginRight: "4px", fontSize: "12px" }}>{item.icon}</span>
      )}
      {item.label}
      {active && (
        <div
          style={{
            position: "absolute",
            bottom: "-2px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "20px",
            height: "2px",
            background: "#8B1A3C",
            borderRadius: "1px",
          }}
        />
      )}
    </button>
  );
}

function MobileNav({
  active,
  onNavigate,
}: {
  active: AppStage;
  onNavigate: (stage: AppStage) => void;
}) {
  return (
    <div
      className="mobile-nav"
      style={{
        display: "none",
        overflowX: "auto",
        padding: "8px 16px",
        gap: "16px",
        borderTop: "1px solid #E8D5A3",
        scrollbarWidth: "none",
      }}
    >
      {navItems.map((item) => (
        <button
          key={item.stage}
          onClick={() => onNavigate(item.stage)}
          style={{
            border: "none",
            cursor: "pointer",
            fontFamily: "'Cinzel', serif",
            fontSize: "9px",
            letterSpacing: "0.06em",
            color: active === item.stage ? "#8B1A3C" : "#5C3D2E",
            fontWeight: active === item.stage ? 600 : 400,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            padding: "4px 8px",
            borderRadius: "20px",
            background: active === item.stage ? "rgba(139,26,60,0.08)" : "transparent",
          }}
        >
          {item.label}
        </button>
      ))}

      <style>{`
        @media (max-width: 768px) {
          .mobile-nav { display: flex !important; }
        }
        @media (max-width: 768px) {
          nav > div:first-child > div:first-child,
          nav > div:first-child > div:last-child {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}