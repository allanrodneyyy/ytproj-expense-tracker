export function get_percentage(part, whole) {
  const percentage = ((part / whole) * 100)

  if (isNaN(percentage))
    return 0;

  return percentage;
} 