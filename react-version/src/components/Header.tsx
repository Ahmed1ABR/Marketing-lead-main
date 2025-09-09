import React from "react";
import { Link } from "react-router-dom";

export const Header: React.FC = () => {
  return (
    <header
      className="border-b"
      style={{
        position: "fixed",
        width: "3000px",
        marginTop: "0px",
        marginBottom: "0px",
        top: "0px",
        backgroundColor: "var(--e-global-color-text)", // #000
        
        zIndex: 1000,
      }}
    >
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div 
          className="flex items-center justify-start"
          style={{
            alignContent: "center",
            alignItems: "center",
          }}
        >
          {/* Logo on the left */}
          <Link to="/" aria-label="Admin By Request">
            <img
              src="/2025-Admin-By-Request-Logos-02.png"
              alt="Admin By Request"
              className="h-12 w-auto"
              style={{ marginLeft: "0px" }}
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
