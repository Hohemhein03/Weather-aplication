import { useEffect, useState } from "react";

export type Location = {
  longitude: null | number;
  latitude: null | number;
  country: null | string;
  city: null | string;
  day: null | number;
  month: null | string;
  weekDay: null | string;
  error: null | boolean;
  message?: string;
};

const useToday = () => {
  const [location, setLocation] = useState<Location>({
    longitude: null,
    latitude: null,
    country: null,
    city: null,
    day: null,
    month: null,
    weekDay: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({
        ...location,
        error: true,
        message:
          "Por favor active la ubicación para poder disfrutar de la aplicación",
      });
    }

      if( location.error === null && location.city === null){
        navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          
            const response = await fetch(
            `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=cddebe483a524f7694769b181c6ff9e9`
          );

          if (!response.ok)
            throw new Error("Error en cargar los datos de la localización");
          
          const data = await response.json();

          setLocation({
            longitude: longitude,
            latitude: latitude,
            country: data.results[0].components.country,
            city: data.results[0].components.state,
            day: new Date().getDate(),
            month:  new Date().toLocaleDateString("es-ES", {
              month: "long",
            }),
            weekDay: new Date().toLocaleDateString("es-ES", {
              weekday: "long",
            }),
            error: false,
          });

        } catch (error) {
          if( import.meta.env.NODE_ENV === "development" ) console.log(error)
         
            setLocation({
              ...location,
              error: true,
              message:
                "Error al cargar los datos de la ubicación: ",
            });
        }
      });
    }
    
  }, [location]);

  return (
    {
      location
    }
  )
};

export default useToday;
