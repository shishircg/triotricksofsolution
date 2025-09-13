import React from "react";

function Card({ title, desc }) {
  return (
    <div className="p-6 bg-white shadow rounded-lg hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

export default Card;
