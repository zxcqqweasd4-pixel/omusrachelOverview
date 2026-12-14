"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorited, setIsFavorited] = useState(false);

  return (
    <button
      className="mt-4 block rounded border px-3 py-1"
      onClick={() => setIsFavorited(!isFavorited)}
    >
      {isFavorited ? "Favorited" : "Add to favorites"}
    </button>
  );
}