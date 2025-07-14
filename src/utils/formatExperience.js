export const formatExperience = (expString) => {
  if (!expString) return "N/A";
  if (expString === "Fresher") return "Fresher";
  return expString.split("–")[1]?.trim() || expString;
};
