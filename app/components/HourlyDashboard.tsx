export default function HourlyDashboard({ data }: any) {

  return (
    <div className="glass rounded-xl p-6 md:p-8 backdrop-blur-md border border-white/10 w-full">

      <h3 className="mb-6 font-semibold p-2 text-xl text-white">
          Hourly Forecast
      </h3>

      <div className="overflow-x-auto hidden-scrollbar">
        <div className="flex gap-3 md:gap-4 pb-2">

          {data.list.slice(0, 12).map((item: any, i: number) => (

            <div
              key={i}
              className="min-w-[70px] md:min-w-[90px] text-center text-xs md:text-sm rounded-2xl bg-white/5 p-3 md:p-4 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <p className="font-semibold text-white mb-2">
                {new Date(item.dt * 1000)
                  .getHours()}
                :00
              </p>

              <p className="font-bold text-lg md:text-xl mb-1">
                {Math.round(item.main.temp)}°
              </p>

              <p className="text-xs capitalize opacity-80">
                {item.weather[0].main}
              </p>

            </div>

          ))}

        </div>
      </div>

      <style jsx>{`
        .hidden-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hidden-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>

    </div>
  )
}
