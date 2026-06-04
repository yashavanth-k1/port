import React from "react";

// Number of snowflakes to render (increased for better visibility)
const SNOWFLAKE_COUNT = 120;

const Snowfall: React.FC = () => {
  const snowflakes = React.useMemo(() => {
    return Array.from({ length: SNOWFLAKE_COUNT }).map((_, i) => {
      const left = Math.random() * 100; // percentage
      const size = Math.random() * 4 + 2; // 2px to 6px
      const delay = Math.random() * 5; // seconds
      const duration = Math.random() * 5 + 5; // 5s to 10s
      const style: React.CSSProperties = {
        left: `${left}%`,
        width: `${size}px`,
        height: `${size}px`,
        background: "#fff",
        opacity: 1,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      };
      return <div key={i} className="snowflake" style={style} />;
    });
  }, []);

  return <div className="snowfall" aria-hidden="true">{snowflakes}</div>;
};

export default Snowfall;
