export const formatDateFromNow = (millies) => {
  const now = new Date(millies);

  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0"); // months are 0-based
  const year = now.getFullYear();

  return `${day}/${month}/${year}`;
};
