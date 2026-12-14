const movies = [
  {
    name: "Parasite",
    releaseDate: 2019,
    imdbRating: 8.5,
    director: "Bong Joon Ho",
    stars: ["Song Kang-ho", "Lee Sun-Kyun", "Cho Yeo-jeong"],
    img: "https://truthout.org/app/uploads/2019/12/2019_1203-parasite-1200x775.jpg",
  },
  {
    name: "Forrest Gump",
    releaseDate: 1994,
    imdbRating: 8.8,
    director: "Robert Zemeckis",
    stars: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
    img: "https://www.wsav.com/wp-content/uploads/sites/75/2024/07/GettyImages-932243080.jpg?strip=1s",
  },
  {
    name: "Hachi: A Dog's Tale",
    releaseDate: 2009,
    imdbRating: 8.1,
    director: "Lasse Hallström",
    stars: ["Richard Gere", "Joan Allen", "Cary-Hiroyuki Tagawa"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmiWh_L8bRHputYMzhAhPsgLjEw1CSZ96MaYAhupB61efuq1LlcXUR6Bs&s=10",
  },
  {
    name: "Breaking Bad",
    releaseDate: "2008 - 2013",
    imdbRating: 9.5,
    director: "Vince Gilligan",
    stars: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    img: "https://ichef.bbci.co.uk/ace/standard/976/cpsprodpb/15C4A/production/_104226198_breakingbad.jpg",
  },
  {
    name: "Chernobyl",
    releaseDate: 2019,
    imdbRating: 9.3,
    director: "Craig Mazin",
    stars: ["Jared Harris", "Jessie Buckley", "Stellan Skarsgård"],
    img: "https://live-production.wcms.abc-cdn.net.au/4ca51c82439f601ad80222f0782409d1?impolicy=wcms_crop_resize&cropH=675&cropW=1199&xPos=0&yPos=0&width=862&height=485",
  },
  {
    name: "Pelé",
    releaseDate: 2021,
    imdbRating: 7.0,
    director: ["Ben Nicholas", "David Tryhorn"],
    stars: ["Pelé", "Muhammad Ali", "Amarildo"],
    img: "https://m.media-amazon.com/images/M/MV5BMjhiNTI2NWMtMjhmYi00MGIyLTg3MGQtNjljYTcxM2I2NWI1XkEyXkFqcGc@._V1_.jpg",
  },
  {
    name: "Ronaldo",
    releaseDate: 2015,
    imdbRating: 6.3,
    director: "Anthony Wonke",
    stars: ["Lionel Messi", "Cristiano Ronaldo", "Dolores Aveiro"],
    img: "https://youth.europa.eu/sites/default/files/nnfe-people/9.jpg",
  },
  {
    name: "Goal! The Dream Begins",
    releaseDate: 2005,
    imdbRating: 6.7,
    director: ["Mike Jefferies", "Adrian Butchart", "Dick Clement"],
    stars: ["Kuno Becker", "Alessandro Nivola", "Anna Friel"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLlit2DZZy9VdhAWjyNZxd_kCj-g4570VOjpqrfFYpfd0ThX1Tcb0vI7s&s=10",
  },
  {
    name: "Social Network",
    releaseDate: 2010,
    imdbRating: 7.8,
    director: "David Fincher",
    stars: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbj-3R0xkvGZn2ZH_BZawuHtx-5EV5dYMKeFG3rCczPvsQ_PuKxXuUQZM&s=10",
  },
  {
    name: "Steve Jobs",
    releaseDate: 2015,
    imdbRating: 7.2,
    director: "Danny Boyle",
    stars: ["Michael Fassbender", "Kate Winslet", "Seth Rogen"],
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo0HWZeZZtAYBexd6FkEflXbH4XBPiJvX2uEAARClzxb2z54WTFBm-gLg3&s=10",
  },
];

const container = document.getElementById("container-Movie");
container.className =
  "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6";

for (let i = 0; i < movies.length; i++) {
  const movie = movies[i];

  const card = document.createElement("div");
  card.className =
    "relative aspect-[2/3] overflow-hidden rounded-2xl shadow-lg hover:-translate-y-2 transition";

  const imgg = document.createElement("img");
  imgg.src = movie.img;
  imgg.alt = movie.name;
  imgg.className = "w-full h-full object-cover";

  const info = document.createElement("div");
  info.className =
    "absolute bottom-0 left-0 w-full p-4 pt-20 bg-gradient-to-t from-black via-black/80 to-transparent text-white";

  const movieName = document.createElement("h1");
  movieName.textContent = movie.name;
  movieName.className = "text-2xl font-black";

  const imdb = document.createElement("p");
  imdb.className = "flex items-center gap-2 text-sm font-bold text-yellow-400";

  const logo = document.createElement("img");
  logo.src = "imdb.svg";
  logo.alt = "IMDb";
  logo.className = "w-10 h-auto";

  const rating = document.createElement("span");
  rating.textContent = movie.imdbRating + " · " + movie.releaseDate;

  imdb.append(logo, rating);

  const directorr = document.createElement("h2");
  directorr.textContent = [].concat(movie.director).join(", ");
  directorr.className = "text-sm font-semibold";

  const casts = document.createElement("h3");
  casts.textContent = movie.stars.join(", ");
  casts.className = "text-xs text-gray-300";

  info.append(movieName, imdb, directorr, casts);
  card.append(imgg, info);
  container.appendChild(card);
}
