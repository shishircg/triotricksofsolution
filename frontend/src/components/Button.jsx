import React from "react";

function Button({ children, href }) {
  if (href) {
    return (
      <a
        href={href}
        className="px-6 py-3 bg-teal-500 rounded-lg shadow hover:bg-teal-600 transition"
      >
        {children}
      </a>
    );
  }
  return (
    <button className="px-6 py-3 bg-teal-500 rounded-lg shadow hover:bg-teal-600 transition">
      {children}
    </button>
  );
}

export default Button;
