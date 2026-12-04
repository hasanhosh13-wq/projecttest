// 3.2 - רשימת שמות הסרטים
export const getTitles = movies =>
    movies.map(movie => movie.title);

// 3.3 - סרטים זמינים לצפייה
export const getAvailable = movies =>
    movies.filter(movie => movie.available);

// 3.4 - חיפוש סרט לפי מזהה
export const getById = (movies, id) =>
    movies.find(movie => movie.id === id);
// 3.5 - סינון סרטים לפי ז'אנר
export const getByGenre = (movies, genre) =>
    movies.filter(movie => movie.genres.includes(genre));

// 3.6 - חיפוש סרט לפי שם
export const searchByTitle = (movies, text) =>
    movies.filter(movie =>
        movie.title.toLowerCase().includes(text.toLowerCase())
    );
    // 3.7 - בדיקת תנאים
export const hasMoviesBefore = (movies, year) =>
    movies.some(movie => movie.year < year);

export const allHaveDirector = movies =>
    movies.every(movie => movie.director?.name);

// 3.8 - שמות השחקנים
export const getCastNames = movie =>
    movie.cast.map(actor => actor.name);
// 3.9 - סרטים לפי במאי
export const getDirectorTitles = (movies, directorName) =>
    movies.filter(movie => movie.director.name === directorName)
          .map(movie => movie.title);

// 3.10 - הסרטים עם הדירוג הגבוה ביותר
export const getTopRated = (movies, count) =>
    [...movies].sort((a, b) => b.rating - a.rating)
               .slice(0, count);
               // 4.2 - הוספת סרט
export const addMovie = (movies, movie) =>
    [...movies, movie];
// 4.3 - מחיקת סרט
export const removeMovie = (movies, id) =>
    movies.filter(movie => movie.id !== id);

// 4.4 - עדכון דירוג
export const updateRating = (movies, id, rating) =>
    movies.map(movie =>
        movie.id === id ? { ...movie, rating } : movie
    );
    export const updateDirectorCountry = (movies, id, country) =>
    movies.map(movie =>
        movie.id === id
            ? { ...movie, director: { ...movie.director, country } }
            : movie
    );

export const addReview = (movies, id, review) =>
    movies.map(movie =>
        movie.id === id
            ? { ...movie, reviews: [...movie.reviews, review] }
            : movie
    );