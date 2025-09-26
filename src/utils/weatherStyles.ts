export type WeatherStyle = {
  bgPage: string;
  bgCard: string;
  absoluteBgCard: string;
  borderCard: string;
  headers: string;
  subtitles: string;
  details: string;
  icon: string;
  weatherName: string;
  bgCeld: string;
  idWeather: string;
};

type WeatherKey = "Clear" | "Cloudy" | "Rainy" | "Snowing" | "Stormy";

const customStyles: Record<WeatherKey, WeatherStyle> = {
  Clear: {
    bgPage: "bg-gradient-to-br from-[#38BDF8] to-[#FFE066]",
    bgCard: "bg-white/70",
    absoluteBgCard: "bg-gradient-to-tr from-white/40 to-transparent opacity-30",
    borderCard: "border-[#38BDF8]",
    headers: "text-[#3B82F6]",
    subtitles: "text-[#64748B]",
    details: "bg-[#FFFACD]",
    icon: "text-[#0EA5E9]",
    weatherName: "Despejado",
    bgCeld: "bg-white/70",
    idWeather: "Clear",
  },

  Cloudy: {
    bgPage: "bg-gradient-to-br from-[#E0E7EF] via-[#A7B6C7] to-[#6B7280]", // gris claro a gris medio con azul grisáceo
    bgCard: "bg-white/60",
    absoluteBgCard: "bg-gradient-to-tr from-white/30 to-transparent opacity-20",
    borderCard: "border-[#A7B6C7]",
    headers: "text-[#374151]",
    subtitles: "text-[#6B7280]",
    details: "bg-[#F3F4F6]",
    icon: "text-[#64748B]",
    weatherName: "Nublado",
    bgCeld: "bg-white/60",
    idWeather: "Cloudy",
  },
  Rainy: {
    bgPage: "bg-gradient-to-br from-slate-600 via-slate-700 to-slate-800", // Gradiente de pizarra oscuro y melancólico
    bgCard: "bg-slate-200/20", // Efecto "vidrio esmerilado"
    absoluteBgCard:
      "bg-gradient-to-tr from-slate-400/20 to-transparent opacity-30", // Brillo sutil
    borderCard: "border-slate-400/50", // Borde semitransparente
    headers: "text-cyan-100", // Cian claro para alta legibilidad
    subtitles: "text-slate-300", // Gris pálido para texto secundario
    details: "bg-slate-600/50", // Fondo para secciones de detalles
    icon: "text-cyan-300", // Cian brillante para el icono
    weatherName: "Lluvioso",
    bgCeld: "bg-slate-200/20", // Consistente con el fondo de la tarjeta
    idWeather: "Rainy",
  },
  Snowing: {
    bgPage:
      "bg-gradient-to-br from-blue-100 via-cyan-200 via-blue-300 to-indigo-400",
    bgCard: "bg-white/30",
    absoluteBgCard:
      "bg-[radial-gradient(circle_at_20%_80%,rgba(255,255,255,0.4)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.3)_0%,transparent_50%)]",
    headers: "text-slate-700",
    borderCard: "border-white/50",
    subtitles: "text-blue-600",
    details: "bg-blue-200",
    icon: "text-slate-700",
    weatherName: "Nevando",
    bgCeld: "bg-white/30",
    idWeather: "Snowing",
  },

  Stormy: {
    bgPage:
      "bg-gradient-to-br from-purple-800 via-slate-800 via-gray-900 to-black",
    bgCard: "bg-white/12",
    absoluteBgCard:
      "[background:conic-gradient(from_45deg,rgba(147,51,234,0.2)_0deg,transparent_90deg,transparent_270deg,rgba(147,51,234,0.2)_360deg)]",
    borderCard: "border-white/20",
    headers: "text-[#FFFFFF]",
    subtitles: "text-[#DDD6FF]",
    details: "bg-purple-400",
    icon: "text-[#FFFFFF]",
    weatherName: "Tormenta",
    bgCeld: "bg-white/12",
    idWeather: "Stormy",
  },
};

const weatherStyles = (weather: string) => {
  function getStyles(weather: string) {
    switch (weather) {
      case "Clear":
        return { ...customStyles.Clear };
      case "Clouds":
        return { ...customStyles.Cloudy };
      case "Rain":
        return { ...customStyles.Rainy };
      case "Drizzle":
        return { ...customStyles.Rainy };
      case "Thunderstorm":
        return { ...customStyles.Stormy };
      case "Snow":
        return { ...customStyles.Snowing };
      case "Mist":
        return { ...customStyles.Cloudy };
      case "Smoke":
        return { ...customStyles.Cloudy };
      case "Haze":
        return { ...customStyles.Cloudy };
      case "Dust":
        return { ...customStyles.Cloudy };
      case "Fog":
        return { ...customStyles.Cloudy };
      case "Sand":
        return { ...customStyles.Stormy };
      case "Ash":
        return { ...customStyles.Stormy };
      case "Squall":
        return { ...customStyles.Rainy };
      case "Tornado":
        return { ...customStyles.Rainy };

      default:
        return { ...customStyles.Clear };
    }
  }

  return getStyles(weather);
};
export default weatherStyles;
