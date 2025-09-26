import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CloudOffRoundedIcon from "@mui/icons-material/CloudOffRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import SelectAnimation from "../animations/Animations";

const Error = () => {
  function iconDeccorations() {
    return (
      <>
        <div className="absolute w-full h-full overflow-hidden">
          <CloudOffRoundedIcon
            className="absolute top-20 left-20 opacity-20 animate-float"
            sx={{ fontSize: "84px" }}
          />
          <CloudOffRoundedIcon
            className="absolute bottom-20 right-40 opacity-20 animate-float"
            sx={{ fontSize: "84px" }}
          />
          <BoltRoundedIcon
            className="absolute top-20 right-40 opacity-20 text-amber-300 animate-pulse"
            sx={{ fontSize: "84px" }}
          />
          <BoltRoundedIcon
            className="absolute top-22 left-25 opacity-15 text-amber-300 animate-pulse"
            sx={{ fontSize: "64px" }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      {iconDeccorations()}
      <SelectAnimation weather="Rainy"/>

      <div className="w-full h-screen flex justify-center items-center bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
        <div className="w-1/3 p-8 flex flex-col justify-center items-center gap-3 rounded-xl bg-[#e6f4fe]/90 border  backdrop-blur-sm border-[#f14d4c]/20 shadow-2xl z-0">
          <div className="relative p-12 rounded-full bg-[#f14d4c]/20 animate-pulse">
            <WarningAmberRoundedIcon
              className="absolute inset-0 m-auto text-[#f14d4c] animate-bounce"
              sx={{ fontSize: "68px" }}
            />
          </div>

          <h2 className="text-2xl font-bold tracking-wider text-[#f14d4c]">
            ¡Tormenta Detectada!
          </h2>
          <h3 className="text-center  mb-4 text-[#3b596e]">
            No pudimos conectar con los servicios meteorológicos. Parece que hay
            una tormenta en nuestros servidores.
          </h3>

          <div className="py-3 w-full bg-[#f14d4c]/10 text-center rounded-2xl border border-[#f14d4c]/20">
            <div className="flex justify-center items-center gap-2 text-sm text-[#f14d4c]">
              <CloudOffRoundedIcon fontSize="small" />
              <h4 className="font-normal">Error de conexión</h4>
            </div>
            <p className="text-xs text-[#3b596e] mt-3">
              Código: WEATHER_SERVICE_UNAVAILABLE
            </p>
          </div>

          <div className="w-full space-y-1 mt-4 text-left text-[#3b596e]/90">
            <h3 className="text-sm font-medium">Posibles soluciones:</h3>
            <ul className="list-disc text-xs space-y-1 ml-5">
              <li> Verifica tu conexión a internet</li>
              <li>Intenta recargar la página</li>
              <li>Espera unos minutos y vuelve a intentar</li>
            </ul>
          </div>

          <button
            type="button"
            className="w-full mt-3 text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br  focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            onClick={() => window.location.reload()}
          >
            Recargar la Página
          </button>
        </div>
      </div>
    </>
  );
};

export default Error;
