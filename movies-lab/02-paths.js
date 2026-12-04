import { loadData } from "./load.js";

const data = loadData();

// גישה לנתוני הסרטים
console.log(data.updatedAt);
console.log(data.movies[0].title);
console.log(data.movies[0].director.name);

// גישה לנתונים מקוננים
console.log(data.movies[2].cast[2].name);
console.log(data.movies[0].reviews[1].author.username);
// מציאת הסרט האחרון
const last = data.movies[data.movies.length - 1];
console.log(last.title);

const field = "year";
console.log(data.movies[3][field]);

// טיפול בנתונים חסרים
const toyStory = data.movies[4];
console.log(toyStory.awards?.oscars ?? 0);
console.log(toyStory.reviews[0]?.text ?? "No reviews yet");