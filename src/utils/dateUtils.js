export const fmt = (d) => new Date(d).toISOString().split("T")[0];

export const addDays = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

export const calcLateFee = (booking, ratePerDay = 200) => {
  if (booking.status !== "Late") return 0;
  const today = new Date();
  const returnDate = new Date(booking.returnDate);
  const diff = Math.max(0, Math.ceil((today - returnDate) / 86400000));
  return diff * ratePerDay;
};

export const isUpcomingReturn = (booking, withinDays = 3) => {
  const today = new Date();
  const returnDate = new Date(booking.returnDate);
  const diff = (returnDate - today) / 86400000;
  return diff >= 0 && diff <= withinDays && booking.status === "Booked";
};

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric",
  });

export const today = new Date();
