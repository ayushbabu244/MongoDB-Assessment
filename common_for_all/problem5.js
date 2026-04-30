// Problem 5: Movie Watchlist System (Ayush version)

// 1. Insert one movie
db.watchlist.insertOne({
  movie_id: "AY001",
  title: "Ayush's Choice",
  genre: "Drama",
  release_year: 2022,
  imdb_rating: 7.5,
  watched: false
});

// 2. Insert 5 movies with different genres
db.watchlist.insertMany([
  { movie_id: "AY002", title: "Dark Knight", genre: "Action", release_year: 2008, imdb_rating: 9.0, watched: true },
  { movie_id: "AY003", title: "3 Idiots", genre: "Comedy", release_year: 2009, imdb_rating: 8.4, watched: true },
  { movie_id: "AY004", title: "Your Name", genre: "Romance", release_year: 2016, imdb_rating: 8.4, watched: false },
  { movie_id: "AY005", title: "Get Out", genre: "Horror", release_year: 2017, imdb_rating: 7.7, watched: false },
  { movie_id: "AY006", title: "Ford v Ferrari", genre: "Sports", release_year: 2019, imdb_rating: 8.1, watched: true }
]);

// 3. Retrieve all movies where watched is false
db.watchlist.find({ watched: false });

// 4. Display only title, genre, and imdb_rating
db.watchlist.find({}, { title: 1, genre: 1, imdb_rating: 1, _id: 0 });

// 5. Delete a movie based on movie_id
db.watchlist.deleteOne({ movie_id: "AY006" });