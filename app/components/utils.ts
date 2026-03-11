const KEY = process.env.NEXT_PUBLIC_WEATHER_KEY

if (!KEY) {
  console.error("API key missing")
}

export async function getWeather(lat: number, lon: number) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${KEY}`
  )

  return res.json()
}

export async function getHourly(lat: number, lon: number) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${KEY}`
  )

  return res.json()
}

export async function getCityWeather(city: string) {
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&units=metric&appid=${KEY}`
  )

  return res.json()
}
