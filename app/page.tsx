"use client"

import { useEffect, useState, useCallback } from "react"

import {
  getWeather,
  getHourly,
  getCityWeather,
} from "./components/utils"

import WeatherDashboard from "./components/WeatherDashboard"
import MiniWidget from "./components/MiniWidget"
import ThemeToggle from "./components/ThemeToggle"
import SearchBar from "./components/SearchBar"


type LocationMode = "prompt" | "manual" | "ready"
type ViewMode = "dashboard" | "widget"

export default function Home() {

  const [weather, setWeather] = useState<any>(null)
  const [hourly, setHourly] = useState<any>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [locationMode, setLocationMode] =
    useState<LocationMode>("prompt")

  const [viewMode, setViewMode] =
    useState<ViewMode>("dashboard")

  const [currentTime, setCurrentTime] =
    useState(new Date())

  

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  

  function handleError(msg: string) {
    setError(msg)
    setLoading(false)
  }

  async function processWeather(w: any) {
    if (w.cod !== 200) {
      handleError("Weather data error")
      return
    }

    const h = await getHourly(
      w.coord.lat,
      w.coord.lon
    )

    setWeather(w)
    setHourly(h)

    setError(null)
    setLoading(false)
    setLocationMode("ready")
  }



  const fetchByCoords = useCallback(
    async (lat: number, lon: number) => {
      try {
        setLoading(true)

        const w = await getWeather(lat, lon)

        await processWeather(w)

      } catch {
        handleError("Failed to fetch weather")
      }
    },
    []
  )


  const fetchByCity = useCallback(
    async (city: string) => {
      try {
        if (!city) return

        setLoading(true)

        const w = await getCityWeather(city)

        await processWeather(w)

      } catch {
        handleError("City not found")
      }
    },
    []
  )



  function requestLocation() {

    setLoading(true)

    if (!navigator.geolocation) {
      handleError("Geolocation not supported")
      setLocationMode("manual")
      return
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        fetchByCoords(
          pos.coords.latitude,
          pos.coords.longitude
        )
      },
      () => {
        handleError("Permission denied")
        setLocationMode("manual")
      },
      { timeout: 10000 }
    )
  }



  function renderContent() {

    /* Loading */

    if (loading) {
      return (
        <div className="glass rounded-3xl text-center p-8 md:p-10 max-w-md w-full min-h-[200px] flex flex-col items-center justify-center">
          <div className="animate-pulse">
            <p className="text-xl font-semibold mb-3">Detecting location...</p>
            <p className="text-white/60 text-sm">Please wait while we locate you.</p>
          </div>
        </div>
      )
    }

    /* Landing */

    if (locationMode === "prompt") {
    return (
      <div className="glass rounded-3xl p-8 md:p-12 lg:p-14 max-w-2xl w-1/2 h-full flex flex-col justify-center text-center mx-auto">

        

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-2 md:mb-4 text-white leading-tight">
          Stay Ahead of the Weather
        </h1>

        {/* Subtitle */}
        <p className="text-white/70 mb-8 md:mb-10 leading-relaxed text-sm md:text-base">
          Allow location access to get automatic local updates, or search for a city manually.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 md:gap-5 w-full max-w-md mx-auto mt-6">

          <button
            onClick={requestLocation}
            className="
              btn
              rounded-full
              px-7 md:px-9
              py-3
              text-sm md:text-base
              font-semibold
              w-full
              border border-black/40
              hover:shadow-lg
              focus:outline-none
              focus:ring-2
              focus:ring-orange-400
              transition-all
            "
          >
            Auto Detect
          </button>

          <button
            onClick={() => setLocationMode('manual')}
            className="
              btn
              rounded-full
              px-7 md:px-9
              py-3
              text-sm md:text-base
              font-semibold
              w-full
              border border-black/40
              bg-white/90
              hover:bg-white
              hover:shadow-lg
              focus:outline-none
              focus:ring-2
              focus:ring-orange-400
              transition-all
            "
          >
            Manual Entry
          </button>

        </div>


      </div>
    )
  }


    /* Manual Search */

    if (locationMode === "manual" && !weather) {
      return (
        <div className="glass rounded-3xl p-8 md:p-12 max-w-md w-1/2 h-full flex flex-col gap-6">

          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Search City</h2>
            <p className="text-white/60 text-xs md:text-sm">Find weather for any location</p>
          </div>

          <SearchBar onSearch={fetchByCity} />

          {error && (
            <div className="bg-red-900/30 border border-red-500/50 rounded-lg p-4">
              <p className="text-red-300 text-sm font-medium">
                ⚠️ {error}
              </p>
            </div>
          )}

          <button
            onClick={() => setLocationMode("prompt")}
            className="text-white/60 hover:text-white transition-colors font-medium text-sm py-2 focus:outline-none focus:ring-2 focus:ring-white/30 rounded-lg px-3"
          >
            ← Back to options
          </button>

        </div>
      )
    }

    /* Weather View */

    if (weather && hourly) {
      return (
        <div className="w-full">

          {viewMode === "dashboard" ? (

            <WeatherDashboard
              weather={weather}
              hourly={hourly}
            />

          ) : (

            <MiniWidget weather={weather} />

          )}

        </div>
      )
    }

    return null
  }

 

  return (
    <div className="min-h-screen bg-gradient-to-b flex flex-col">

      {/* HEADER */}
      <header className="sticky top-0 z-50 h-16 md:h-20 flex items-center border-b border-white/10 bg-gradient-to-b from-[var(--night1)] to-transparent backdrop-blur-sm">
        <div className="max-w-6xl mx-auto w-full px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">☀️</span>
            <h1 className="font-bold text-lg md:text-xl text-white">
              SkyCast
            </h1>
          </div>

          {/* Controls */}
          <div className="flex gap-3 md:gap-4 items-center">
            {weather && (
              <nav className="hidden sm:flex bg-white hover:bg-white/20 p-1 rounded-full gap-1 backdrop-blur-sm border border-white/10">
                <button
                  onClick={() => setViewMode("dashboard")}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    viewMode === "dashboard"
                      ? "bg-white/20 text-white shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Dashboard
                </button>
                <button
                  onClick={() => setViewMode("widget")}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    viewMode === "widget"
                      ? "bg-white/20 text-white shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Widget
                </button>
              </nav>
            )}
            <div className="sm:hidden">
              {weather && (
                <button
                  onClick={() => setViewMode(viewMode === "dashboard" ? "widget" : "dashboard")}
                  className="px-3 py-1.5 bg-white/10 text-white text-xs rounded-full border border-white/20 hover:bg-white/20 transition-all"
                  title="Toggle view"
                >
                  {viewMode === "dashboard" ? "Widget" : "Dashboard"}
                </button>
              )}
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="w-full max-w-6xl flex flex-col items-center justify-center">
          {renderContent()}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-4 md:py-6 px-4 md:px-6 text-center text-xs md:text-sm opacity-60 border-t border-white/5">
        <p>SkyCast Weather © {currentTime.getFullYear()}</p>
      </footer>

    </div>
  )
}
