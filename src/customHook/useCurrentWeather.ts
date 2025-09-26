import { useEffect, useState } from "react";

interface Props {
  latitude: number | null;
  longitude: number | null;
}

export type WeatherData = {
  weather?: [
    {
      main: string;
    }
  ];
  main?: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind?: {
    speed: number;
  };
  rain?: {
    "1h": number;
  };
  clouds?: {
    all: number
  };
  visibility?: number
  error: null | boolean;
  message?: string;
};

const useCurrentWeather = (props: Props) => {
  const { latitude, longitude } = props;
  const [currentWeather, setCurrentWeather] = useState<WeatherData>({
    error: null,
  });
  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiKey = import.meta.env.VITE_API_KEY;

        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}`
        );
        if (!response.ok)
          throw new Error("No se pudo obtener los detalles del clima");
        const data = await response.json();
        setCurrentWeather({
          ...data,
          error: false,
        });
      } catch (error) {
        if (import.meta.env.NODE_ENV === "development") console.log(error);

        setCurrentWeather({
          error: true,
          message: "No se pudo obtener los detalles del clima",
        });
      }
    };
    if (longitude && latitude) fetchData();
  }, [latitude, longitude]);

  return {
    currentWeather,
  };
};
export default useCurrentWeather;
