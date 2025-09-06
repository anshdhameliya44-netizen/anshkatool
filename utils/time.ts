
// Formats time in seconds to a HH:MM:SS string
export const formatTime = (timeInSeconds: number): string => {
  const time = Math.round(timeInSeconds);
  const hours = Math.floor(time / 3600);
  const minutes = Math.floor((time % 3600) / 60);
  const seconds = time % 60;

  return [hours, minutes, seconds]
    .map(v => v.toString().padStart(2, '0'))
    .join(':');
};

// Parses a HH:MM:SS string to seconds
export const parseTime = (timeString: string): number => {
  const parts = timeString.split(':').map(part => parseInt(part, 10));
  if (parts.length !== 3 || parts.some(isNaN)) {
    return NaN;
  }
  const [hours, minutes, seconds] = parts;
  return hours * 3600 + minutes * 60 + seconds;
};
