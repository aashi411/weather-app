export default function MiniWidget({ weather }: any) {

  return (
    <div className="glass rounded-2xl p-8 md:p-10 max-w-sm mx-auto w-1/2 text-center backdrop-blur-md border border-black/10">

      

      <h3 className="font-bold text-3xl md:text-xl text-white">
        {weather.name}
      </h3>

      <p className="text-xs md:text-sm opacity-70 mb-4">
        {new Date().toLocaleTimeString()}
      </p>

      <p className="text-4xl md:text-5xl font-bold my-4 md:my-6">
        {Math.round(weather.main.temp)}<span className="text-3xl">°</span>
      </p>

      <p className="text-sm md:text-base capitalize opacity-90 font-medium">
        {weather.weather[0].description}
      </p>

      {/* Quick Stats */}
      <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="opacity-70 text-xs mb-1">Humidity</p>
          <p className="font-semibold">{weather.main.humidity}%</p>
        </div>
        <div>
          <p className="opacity-70 text-xs mb-1">Wind</p>
          <p className="font-semibold">{Math.round(weather.wind.speed)}m/s</p>
        </div>
      </div>

    </div>
  )
}
