import type { WeatherStyle } from "../utils/weatherStyles";

interface Props {
    children: React.ReactNode;
    weatherStyle: WeatherStyle;
}

const WeatherDetails = (props: Props) => {
    const { weatherStyle, children } = props;
    return (
        <>
            <div 
                className={`flex flex-col w-full sm:w-max text-center px-5 sm:px-8 py-6 gap-9 ${weatherStyle.bgCard} border ${weatherStyle.borderCard} rounded-3xl `}
            >
                <h2 className={` text-sm font-bold tracking-widest ${ weatherStyle.headers }`} >DETALLES DEL CLIMA</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {children}
                </div>
            </div>
        </>
    )

}
export default WeatherDetails;