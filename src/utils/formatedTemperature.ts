const formatedTemperature = (temp: number) => {
  return (temp - 273.15).toFixed(0);
};

export default formatedTemperature;
