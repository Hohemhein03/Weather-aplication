import type { Location } from "../customHook/useToday";
import FmdGoodOutlinedIcon from "@mui/icons-material/FmdGoodOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import type { WeatherStyle } from "../utils/weatherStyles";

interface Props {
  location: Location;
  weatherStyle: WeatherStyle;
}
const CurrentLocation = (props: Props) => {
  const { location, weatherStyle } = props;
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center gap-2">
        
        <div className="flex items-center gap-1 text-center">
          <FmdGoodOutlinedIcon
            className={`${weatherStyle.icon}`}
            sx={{ fontSize: "17px" }}
          />
          <span className={`${weatherStyle.headers} text-2xl font-bold`}>
            {location.country}, {location.city}
          </span>
        </div>

        <div className="flex items-center gap-1 text-center">
          <AccessTimeOutlinedIcon
            className={`${weatherStyle.icon}`}
            sx={{ fontSize: "17px" }}
          />
          <span
            className={`${weatherStyle.subtitles} text-base font-medium tracking-wide`}
          >
            {location.weekDay}, {location.day} de {location.month}{" "}
          </span>


        </div>
      </div>
    </>
  );
};
export default CurrentLocation;
