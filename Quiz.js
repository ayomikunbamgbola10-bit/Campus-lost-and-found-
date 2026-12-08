function getMonthName(monthNumber) {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12) {
    return "Invalid Month";
  }

  return monthNames[monthNumber - 1];
}

module.exports = getMonthName;