import CurrentLocation from "./components/CurrentLocation";
import useCurrentWeather from "./customHook/useCurrentWeather";
import useToday, { type Location } from "./customHook/useToday";

import { useEffect, useState } from "react";
import weatherStyles, { type WeatherStyle } from "./utils/weatherStyles";
import MainTemperature from "./components/MainTemperature";
import WeatherDetails from "./components/WeatherDetails";
import ClimateCharacteristics from "./components/ClimateCharacteristics";

/*Icons*/
import OpacityIcon from "@mui/icons-material/Opacity";
import AirIcon from "@mui/icons-material/Air";
import WaterDropOutlinedIcon from "@mui/icons-material/WaterDropOutlined";
import ThermostatOutlinedIcon from "@mui/icons-material/ThermostatOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import CloudIcon from "@mui/icons-material/Cloud";

/*Animations*/
import SelectAnimation from "./components/animations/Animations";
import Loading from "./components/loader/Loading";
import Error from "./components/error/Error";

function App() {
  const { location }: { location: Location } = useToday();
  const { currentWeather } = useCurrentWeather({
    latitude: location.latitude,
    longitude: location.longitude,
  });
  const [weatherStyle, setWeatherStyle] = useState<null | WeatherStyle>(null);

  useEffect(() => {
    if (currentWeather.weather !== undefined) {
      setWeatherStyle(weatherStyles(currentWeather.weather[0]?.main));
    }
  }, [currentWeather]);

  if (
    location.error === null ||
    currentWeather.error === null ||
    weatherStyle === null
  ) {
    return <Loading />;
  }

  if ( location.error || currentWeather.error) {
    return <Error />;
  }

  return (
    <>
      <SelectAnimation weather={weatherStyle.idWeather} />
      <div
        className={`w-full py-5 flex flex-col items-center justify-center gap-3 ${weatherStyle.bgPage} `}
      >
        <CurrentLocation location={location} weatherStyle={weatherStyle} />
        <MainTemperature
          currentWeather={currentWeather}
          weatherStyle={weatherStyle}
        />
        <WeatherDetails weatherStyle={weatherStyle}>
          <ClimateCharacteristics
            detailsName={"Humedad"}
            detailsValue={currentWeather.main?.humidity || 0}
            detailtUnit="%"
            weatherStyle={weatherStyle}
          >
            <OpacityIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>

          <ClimateCharacteristics
            detailsName={"Viento"}
            detailsValue={
              currentWeather.wind?.speed
                ? parseInt((currentWeather.wind?.speed * 3.6).toFixed(0))
                : 0
            }
            detailtUnit="km/h"
            weatherStyle={weatherStyle}
          >
            <AirIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>

          <ClimateCharacteristics
            detailsName={"Lluvia"}
            detailsValue={currentWeather.rain?.["1h"] || 0}
            detailtUnit="%"
            weatherStyle={weatherStyle}
          >
            <WaterDropOutlinedIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>

          <ClimateCharacteristics
            detailsName={"Presión"}
            detailsValue={currentWeather.main?.pressure || 0}
            detailtUnit="hPa"
            weatherStyle={weatherStyle}
          >
            <ThermostatOutlinedIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>

          <ClimateCharacteristics
            detailsName={"Visibilidad"}
            detailsValue={
              currentWeather.visibility
                ? parseInt((currentWeather.visibility / 1000).toFixed(2))
                : 0
            }
            detailtUnit="km"
            weatherStyle={weatherStyle}
          >
            <VisibilityOutlinedIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>

          <ClimateCharacteristics
            detailsName={"Nubosidad"}
            detailsValue={currentWeather.clouds?.all || 0}
            detailtUnit="%"
            weatherStyle={weatherStyle}
          >
            <CloudIcon
              className={`
                          ${weatherStyle.icon} 
                          opacity-90
                          transition-transform
                          duration-300
                          ease-in-out
                          group-hover:scale-105
                          group-hover:drop-shadow-lg
            `}
            />
          </ClimateCharacteristics>
        </WeatherDetails>
      </div>
    </>
  );
}

export default App;
