export const capitalize = (
  text
) => {
  if (!text) return "";

  return (
    text
      .charAt(0)
      .toUpperCase() +
    text.slice(1)
  );
};

export const truncateText = (
  text,
  length = 50
) => {
  if (!text) return "";

  return text.length >
    length
    ? text.substring(
        0,
        length
      ) + "..."
    : text;
};

export const formatRating = (
  rating
) => {
  return Number(
    rating || 0
  ).toFixed(1);
};