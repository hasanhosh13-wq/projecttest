import { readFileSync } from "node:fs";

// טעינת נתונים מקובץ JSON
export const loadData = () => {
    const text = readFileSync("movies.json", "utf-8");
    return JSON.parse(text);
};