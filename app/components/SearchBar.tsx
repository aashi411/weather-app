"use client"

import { useState, KeyboardEvent } from "react"

export default function SearchBar({ onSearch }: any) {

  const [city, setCity] = useState("")

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && city.trim()) {
      onSearch(city)
      setCity("")
    }
  }

  const handleClick = () => {
    if (city.trim()) {
      onSearch(city)
      setCity("")
    }
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Search city (e.g., Mumbai, Delhi)"
        className="flex-1 px-5 py-3 rounded-full text-black text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all placeholder-gray-500"
      />

      <button
        onClick={handleClick}
        disabled={!city.trim()}
        className="btn rounded-full px-8 py-3 text-sm md:text-base font-semibold w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
      >
        Search
      </button>

    </div>
  )
}
