import { canonicalUrl } from "./metadata";

export type GuideCover = {
  /** Filename stem in /public/guides/ (dairy, deli, …) */
  file: string;
  alt: string;
};

export const GUIDE_COVERS: Record<string, GuideCover> = {
  "how-to-choose-dairy-fridge": {
    file: "dairy",
    alt: "חלבייה פתוחה לעסק – מקרר תצוגה למוצרי חלב ושתייה",
  },
  "minimarket-fridges-guide": {
    file: "minimarket",
    alt: "מקררים ומקפיאים במינימרקט – חלבייה, שתייה וקירור מסחרי",
  },
  "deli-fridge-what-to-check": {
    file: "deli",
    alt: "ויטרינת מעדנייה מעל דלפק – מקרר תצוגה לגבינות ונקניקים",
  },
  "commercial-vs-industrial-fridge": {
    file: "industrial",
    alt: "מקרר מסחרי ומקרר תעשייתי לעסק – ציוד קירור מקצועי",
  },
  "upright-display-fridge-drinks": {
    file: "drinks",
    alt: "מקרר תצוגה עומד לשתייה – דלתות זכוכית בחנות",
  },
  "upright-vs-chest-freezer-business": {
    file: "freezer",
    alt: "מקפיא עומד ומקפיא שוכב לעסק – קירור מסחרי",
  },
  "stainless-steel-upright-fridge": {
    file: "stainless-steel",
    alt: "שני מקררי נירוסטה עומדים במטבח מקצועי של מסעדה",
  },
  "cake-display-fridge-cafe": {
    file: "cake-display",
    alt: "ויטרינת קירור לעוגות עם תאורת לד על דלפק של בית קפה",
  },
  "restaurant-fridges-guide": {
    file: "restaurant-fridges",
    alt: "מטבח מסעדה עם מקררי ומקפיאי נירוסטה עומדים ומקרר תצוגה לשתייה",
  },
  "display-freezer-ice-cream": {
    file: "display-freezer-ice-cream",
    alt: "מקפיא תצוגה שוכב עם זכוכית מעוגלת מלא בגלידות ומוצרים קפואים במינימרקט",
  },
  "butcher-shop-refrigeration": {
    file: "butcher-shop-refrigeration",
    alt: "ויטרינת בשר עם זכוכית ישרה ומקרר נירוסטה בקצבייה",
  },
  "fruit-vegetable-display-fridge": {
    file: "fruit-vegetable-display-fridge",
    alt: "חלבייה פתוחה עם פירות וירקות בחנות",
  },
  "industrial-fridge-guide": {
    file: "industrial-fridge-guide",
    alt: "מקרר תעשייתי עומד מנירוסטה במטבח מקצועי עם ירקות טריים",
  },
  "industrial-freezer-business": {
    file: "industrial-freezer-business",
    alt: "מקפיאים תעשייתיים עומדים מנירוסטה ומקפיא שוכב עם מכסה זכוכית לעסק",
  },
  "display-fridge-business": {
    file: "display-fridge-business",
    alt: "מקררי תצוגה בחנות: חלבייה פתוחה, מעדנייה עם זכוכית ומקרר שתייה עומד",
  },
  "upright-industrial-freezer": {
    file: "upright-industrial-freezer",
    alt: "מקפיא עומד תעשייתי לעסק – מקפיא תצוגה עומד עם דלת זכוכית ומקפיא נירוסטה עומד",
  },
  "cafe-refrigeration-equipment": {
    file: "cafe-refrigeration-equipment",
    alt: "ויטרינת עוגות מוארת, מקרר שתייה עם דלת זכוכית ומקרר נירוסטה מאחורי הבר בבית קפה",
  },
};

export function getGuideCover(slug: string): GuideCover | undefined {
  return GUIDE_COVERS[slug];
}

export function guideCoverJpgPath(slug: string): string | undefined {
  const cover = getGuideCover(slug);
  return cover ? `/guides/${cover.file}.jpg` : undefined;
}

export function guideCoverOgUrl(slug: string): string | undefined {
  const path = guideCoverJpgPath(slug);
  return path ? canonicalUrl(path) : undefined;
}
