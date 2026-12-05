export const trialExams = ["IELTS Academic", "IELTS General", "PTE Academic", "PTE Core", "TOEFL iBT", "Duolingo English Test", "CELPIP", "GRE", "GMAT", "Digital SAT", "dMAT (Germany)", "German", "French"];
export const trialCountries = ["Canada", "USA", "UK", "Australia", "Germany", "France", "Ireland", "New Zealand", "Other"];
export const trialBatches = ["Morning", "Afternoon", "Evening"];

export function normalizeTrialPhone(value) {
  if (typeof value !== "string" || value.length > 30) return null;
  const phone = value.trim().replace(/[\s()-]/g, "");
  if (/^[6-9]\d{9}$/.test(phone)) return `+91${phone}`;
  if (/^\+91[6-9]\d{9}$/.test(phone)) return phone;
  if (phone.startsWith("+91")) return null;
  return /^\+[1-9]\d{7,14}$/.test(phone) ? phone : null;
}
