import type { WeatherData } from "../customHook/useCurrentWeather";
import formatedTemperature from "../utils/formatedTemperature";
import type { WeatherStyle } from "../utils/weatherStyles";

interface Props {
  currentWeather: WeatherData;
  weatherStyle: WeatherStyle;
}

const MainTemperature = (props: Props) => {
  const { currentWeather, weatherStyle } = props;
  const CelsiusTemp = formatedTemperature(currentWeather.main?.temp || 0);

  return (
    <>
      <div
        className={`relative flex flex-col justify-center items-center gap-3 px-18 sm:px-32 w-full sm:w-max  pt-6 pb-8 ${weatherStyle.bgCard}  rounded-3xl border-1 ${weatherStyle.borderCard} z-10 `}
      >
        <div
          className={`absolute inset-0 rounded-lg ${weatherStyle.absoluteBgCard}`}
        ></div>
        <div
          className={`absolute w-3 h-3 top-4 right-4 rounded-full ${weatherStyle.details} opacity-60`}
        ></div>
        <div
          className={`absolute w-1 h-8 left-4 top-1/2 ${weatherStyle.details} opacity-20`}
        ></div>
        <div
          className={`absolute w-2 h-2 bottom-4 left-4 rounded-full ${weatherStyle.details} opacity-60`}
        ></div>

        <div className={`flex flex-col items-center justify-center gap-3`}>
          <h2
            className={`text-8xl font-black  tracking-tighter ${weatherStyle.headers}`}
          >
            {CelsiusTemp}°
          </h2>
          <div className={`w-16 h-1 opacity-60 ${weatherStyle.details}`}></div>
        </div>

        <p className={`${weatherStyle.headers} font-bold text-2xl`}>
          {weatherStyle.weatherName}
        </p>

        <p className={` ${weatherStyle.subtitles} mb-4`}>
          Sensación Térmica
          {` ${formatedTemperature(currentWeather.main?.feels_like || 0)}`}°
        </p>

        <div className=" flex flex-col justify-center items-center gap-1 ">
          <div
            className={`content-[""] block w-8 h-1 ${weatherStyle.details} rounded`}
          ></div>

          <p className={`${weatherStyle.headers} text-sm`}>Hoy</p>
        </div>
      </div>
    </>
  );
};
export default MainTemperature;
