const RULES = [
  { category: "roads", keywords: ["pothole", "road", "traffic", "speed breaker", "accident"] },
  { category: "water", keywords: ["water", "leak", "pipeline", "sewage", "tap", "drain"] },
  { category: "electricity", keywords: ["electric", "power", "outage", "street light", "light", "transformer"] },
  { category: "transport", keywords: ["bus", "metro", "train", "stop", "route", "parking"] },
  { category: "cleanliness", keywords: ["garbage", "trash", "waste", "dirty", "smell"] },
  { category: "safety", keywords: ["unsafe", "crime", "police", "security", "harassment"] },
];

function categorizeText(text = "") {
  const t = String(text).toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((k) => t.includes(k))) return rule.category;
  }
  return "general";
}

module.exports = { categorizeText };

