"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [favorited, setFavorited] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFavorited(!favorited)}
      className="mb-6 rounded-lg border px-4 py-2 hover:bg-gray-100"
    >
      {favorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}
