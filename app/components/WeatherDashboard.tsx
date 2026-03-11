import MainWeatherCard from "./MainWeatherCard"
import HourlyDashboard from "./HourlyDashboard"

export default function WeatherDashboard({
  weather,
  hourly,
}: any) {

  return (
    <div className="w-[860px] max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col justify-center gap-6 md:gap-8">

      <MainWeatherCard weather={weather} />
        <br />
      <HourlyDashboard data={hourly} />

    </div>
  )
}
