import type { ReactNode } from "react";
import type { WeatherStyle } from "../utils/weatherStyles";

interface Props {
  detailsName: string;
  detailsValue: number;
  detailtUnit: string;
  weatherStyle: WeatherStyle;
  children: ReactNode;
}

const ClimateCharacteristics = (props: Props) => {
  const { detailsName, detailsValue, detailtUnit, weatherStyle, children } =
    props;
  return (
    <>
      <div
        className={`flex flex-col justify-center items-center gap-1 py-2 px-1 sm:px-4 ${weatherStyle.bgCeld} border ${weatherStyle.borderCard} rounded-2xl group`}
      >
        {children}
        <h3 className={` font-semibold text-sm ${weatherStyle.subtitles}`}>
          {detailsName}
        </h3>
        <p className={` font-bold text-sm ${weatherStyle.headers}`}>
          {detailsValue + " " + detailtUnit}
        </p>
      </div>
    </>
  );
};

export default ClimateCharacteristics;
