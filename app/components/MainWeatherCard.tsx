export default function MainWeatherCard({ weather }: any) {

  // Safety check
  if (!weather || !weather.main) {
    return (
      <div className="glass rounded-3xl text-center w-1/2 p-8 md:p-10">
        <p className="text-white/60">Loading weather...</p>
      </div>
    )
  }

  return (
    <div className="glass rounded-2xl text-center p-8 md:p-10 backdrop-blur-md border border-white/10">

      <h2 className="text-lg md:text-2xl font-semibold text-white mb-1">
        {weather.name}
      </h2>

      <p className="text-sm opacity-70 mb-6">
        {new Date().toLocaleString()}
      </p>

      <h1 className="text-5xl md:text-6xl font-bold my-4 md:my-6">
        {Math.round(weather.main.temp)}<span className="text-4xl md:text-5xl">°</span>
      </h1>

      <p className="capitalize text-base md:text-lg opacity-90 font-medium">
        {weather.weather[0].description}
      </p>

      {/* Weather Details */}
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10 text-sm">
        <div>
          <p className="opacity-70 text-xs mb-1">Feels Like</p>
          <p className="font-semibold text-lg">{Math.round(weather.main.feels_like)}°</p>
        </div>
        <div>
          <p className="opacity-70 text-xs mb-1">Humidity</p>
          <p className="font-semibold text-lg">{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="opacity-70 text-xs mb-1">Pressure</p>
          <p className="font-semibold text-lg">{weather.main.pressure}mb</p>
        </div>
      </div>

    </div>
  )
}
