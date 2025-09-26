import { useMemo } from "react";
import "../../assets/animations/rain.css";
import "../../assets/animations/snow.css";
import "../../assets/animations/electryStorm.css";
import SunnyIcon from '@mui/icons-material/Sunny';
import "../../assets/animations/cloudy.css"
/*Rain*/

const DROP_COUNT = 40;

const RainAnimation = () => {
  const drops = useMemo(
    () =>
      Array.from({ length: DROP_COUNT }).map(() => ({
        left: `${Math.random() * 100}%`,
        animationDelay: `${Math.random() * 1}s`,
        animationDuration: `${0.8 + Math.random() * 0.7}s`,
        height: `${14 + Math.random() * 16}px`,
      })),
    []
  );

  return (
    <div className="rain-container z-50">
      {drops.map((drop, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: drop.left,
            animationDelay: drop.animationDelay,
            animationDuration: drop.animationDuration,
            height: drop.height,
          }}
        />
      ))}
    </div>
  );
};

/*Snow*/

const SNOW_COUNT = 35;

const SnowAnimation = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: SNOW_COUNT }).map(() => ({
        left: `${Math.random() * 100}%`,
        size: `${6 + Math.random() * 10}px`,
        animationDelay: `${Math.random() * 1.5}s`,
        animationDuration: `${2.5 + Math.random() * 2.5}s`,
        opacity: 0.5 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <div className="snow-container z-50">
      {flakes.map((flake, i) => (
        <div
          key={i}
          className="snow-flake"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            animationDelay: flake.animationDelay,
            animationDuration: flake.animationDuration,
          }}
        />
      ))}
    </div>
  );
};

/*Thunderstorm*/
const getRandom = (min: number, max: number) =>
  Math.random() * (max - min) + min;

const StormyAnimation = () => (
  <>
    <div className="stormy-flash" />
    <div className="stormy-rain z-50">
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="stormy-drop"
          style={{
            left: `${getRandom(0, 100)}vw`,
            top: `${getRandom(-20, 80)}vh`,
            animationDelay: `${getRandom(0, 0.7)}s`,
            animationFillMode: "backwards",
          }}
        />
      ))}
    </div>
  </>
);


/*Clear*/
const ClearAnimation = () => {
  return (
    <>
      <div className="absolute top-10 left-20">
        <SunnyIcon className="animate-spin-sun-infinite text-[#FFE066] opacity-60" sx={{ fontSize: "68px" }} />
      </div>
    </>
  )
}

import WbCloudyOutlinedIcon from '@mui/icons-material/WbCloudyOutlined';



const fixedClouds = [
  // Esquinas y bordes superiores (simétricas invertidas, más cerca)
  { top: '12vh', left: '74vw', size: '68px', color: 'rgba(255,255,255,0.92)', opacity: 0.9, floatAnim: 'cloudy-float-0', duration: '8s', delay: '0s' },
  { top: '12vh', left: '14vw', size: '68px', color: 'rgba(255,255,255,0.92)', opacity: 0.9, floatAnim: 'cloudy-float-0', duration: '8s', delay: '0.2s' },
  // Bordes laterales (simétricas invertidas, más cerca)
  { top: '32vh', left: '78vw', size: '48px', color: '#F3F4F6', opacity: 0.8, floatAnim: 'cloudy-float-2', duration: '8.5s', delay: '0.7s' },
  { top: '32vh', left: '22vw', size: '48px', color: '#F3F4F6', opacity: 0.8, floatAnim: 'cloudy-float-2', duration: '8.5s', delay: '0.9s' },
  // Bordes inferiores (simétricas invertidas, más cerca)
  { top: '74vh', left: '70vw', size: '60px', color: '#E0E7EF', opacity: 0.7, floatAnim: 'cloudy-float-1', duration: '9.2s', delay: '0.6s' },
  { top: '74vh', left: '20vw', size: '60px', color: '#E0E7EF', opacity: 0.7, floatAnim: 'cloudy-float-1', duration: '9.2s', delay: '0.8s' },
];

const CloudyAnimation = () => {
  return (
    <div className="cloudy-animation-container pointer-events-none">
      {fixedClouds.map((cloud, i) => (
        <WbCloudyOutlinedIcon
          key={i}
          className={`cloudy-cloud ${cloud.floatAnim}`}
          sx={{ fontSize: cloud.size, color: cloud.color, opacity: cloud.opacity }}
          style={{
            position: 'absolute',
            top: cloud.top,
            left: cloud.left,
            animation: `${cloud.floatAnim} ${cloud.duration} ease-in-out ${cloud.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

const SelectAnimation = ({ weather }: { weather: string }) => {
  switch (weather) {
    case "Clear":
      return <ClearAnimation />;
    case "Cloudy":
      return <CloudyAnimation />;
    case "Rainy":
      return <RainAnimation />;
    case "Snowing":
      return <SnowAnimation />;
    case "Stormy":
      return <StormyAnimation />;
    default:
      return null;
  }
};

export default SelectAnimation;
