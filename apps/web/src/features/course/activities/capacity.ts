// Invented volumes of one class bin over five school days, kg.
export const volumes = [14, 22, 19, 27, 24];
export const overflowDays = (capacity: number) => volumes.filter((volume) => volume > capacity).length;
