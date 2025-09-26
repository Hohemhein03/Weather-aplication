import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import WbCloudyOutlinedIcon from "@mui/icons-material/WbCloudyOutlined";
import ElectricBoltIcon from "@mui/icons-material/ElectricBolt";

const Loading = () => {
  function iconDeccorations() {
    return (
      <>
        <div className="absolute w-full h-full overflow-hidden">
        {/* Grupo superior */}
          <WbCloudyOutlinedIcon
            className="absolute opacity-20 left-[8%] top-[12%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "45px", md: "70px" } }}
            style={{ animationDelay: "0s" }}
          />
          <ElectricBoltIcon
            className="absolute opacity-30 right-[15%] top-[18%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "35px", md: "50px" } }}
            style={{ animationDelay: "0.4s" }}
          />
        
        {/* Grupo medio */}
          <WbCloudyOutlinedIcon
            className="absolute opacity-25 left-[20%] top-[45%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "50px", md: "65px" } }}
            style={{ animationDelay: "0.8s" }}
          />
          <WbCloudyOutlinedIcon
            className="absolute opacity-20 right-[25%] top-[40%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "40px", md: "60px" } }}
            style={{ animationDelay: "1.2s" }}
          />
        
        {/* Grupo inferior */}
          <WbCloudyOutlinedIcon
            className="absolute opacity-30 left-[15%] bottom-[15%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "42px", md: "55px" } }}
            style={{ animationDelay: "1.6s" }}
          />
          <ElectricBoltIcon
            className="absolute opacity-25 right-[20%] bottom-[20%] text-[#0079bf] animate-bounce-soft"
            sx={{ fontSize: { xs: "38px", md: "45px" } }}
            style={{ animationDelay: "2s" }}
          />
      </div>
      </>
    );
  }

  return (
    <>
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100">
        {iconDeccorations()}
        <div className="md:w-1/3 p-8 flex flex-col justify-center items-center gap-4 bg-[#f2f2ff]/80 backdrop-blur-sm rounded-2xl shadow-2xl">
          <div className="p-4 rounded-full bg-[#0079bf]/20 animate-pulse-glow">
            <LightModeOutlinedIcon
              className="animate-spin text-[#0079bf] opacity-80"
              sx={{ fontSize: "68px" }}
            />
          </div>

          <h2 className="text-2xl text-center text-balance font-bold text-[#000d1e]">
            Cargando el Clima
          </h2>

          <h3 className="text-lg text-pretty text-center text-[#3b596e]">
            Obteniendo los datos meteorológicos más recientes para ti...
          </h3>

          <div className="flex gap-2 m-4">
            <div className="w-2 h-2 bg-[#0079bf] rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-[#0079bf] rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-[#0079bf] rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>

          <div className="h-2 w-full bg-gradient-to-r from-[#0079bf] to-[#00adba] rounded-2xl animate-pulse"></div>
        </div>
      </div>
    </>
  );
};

export default Loading;
