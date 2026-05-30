const baseMovies = [
  {
    id: 1,
    title: 'Dune: Part Two',
    releaseYear: '2024',
    releaseDate: '2024-02-27',
    rating: '8.5',
    language: 'EN',
    runtime: '166 min',
    genres: 'Science Fiction, Adventure',
    poster:
      'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    overview:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
  },
  {
    id: 2,
    title: 'Oppenheimer',
    releaseYear: '2023',
    releaseDate: '2023-07-19',
    rating: '8.1',
    language: 'EN',
    runtime: '181 min',
    genres: 'Drama, History',
    poster:
      'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    overview:
      'The story of J. Robert Oppenheimer and the creation of the atomic bomb during World War II.',
  },
  {
    id: 3,
    title: 'Interstellar',
    releaseYear: '2014',
    releaseDate: '2014-11-05',
    rating: '8.4',
    language: 'EN',
    runtime: '169 min',
    genres: 'Adventure, Drama, Science Fiction',
    poster:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/pbrkL804c8yAv3zBZR4QPEafpAR.jpg',
    overview:
      'A team of explorers travels through a wormhole in space in an attempt to ensure humanity survives.',
  },
  {
    id: 4,
    title: 'The Batman',
    releaseYear: '2022',
    releaseDate: '2022-03-01',
    rating: '7.7',
    language: 'EN',
    runtime: '177 min',
    genres: 'Crime, Mystery, Thriller',
    poster:
      'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/b0PlSFdDwbyK0cf5RxwDpaOJQvQ.jpg',
    overview:
      'Batman ventures into Gotham City’s underworld when a sadistic killer leaves behind a trail of cryptic clues.',
  },
  {
    id: 5,
    title: 'Spider-Man: Across the Spider-Verse',
    releaseYear: '2023',
    releaseDate: '2023-05-31',
    rating: '8.4',
    language: 'EN',
    runtime: '140 min',
    genres: 'Animation, Action, Adventure',
    poster:
      'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    overview:
      'Miles Morales catapults across the Multiverse, where he encounters a team charged with protecting its existence.',
  },
  {
    id: 6,
    title: 'Everything Everywhere All at Once',
    releaseYear: '2022',
    releaseDate: '2022-03-24',
    rating: '7.8',
    language: 'EN',
    runtime: '140 min',
    genres: 'Action, Adventure, Science Fiction',
    poster:
      'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/ss0Os3uWJfQAENILHZUdX8Tt1OC.jpg',
    overview:
      'An exhausted laundromat owner is swept into a multiverse adventure that only she can resolve.',
  },
  {
    id: 7,
    title: 'Blade Runner 2049',
    releaseYear: '2017',
    releaseDate: '2017-10-04',
    rating: '7.6',
    language: 'EN',
    runtime: '164 min',
    genres: 'Science Fiction, Drama',
    poster:
      'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/sAtoMqDVhNDQBc3QJL3RF6hlhGq.jpg',
    overview:
      'A young blade runner uncovers a long-buried secret that could plunge society into chaos.',
  },
  {
    id: 8,
    title: 'Parasite',
    releaseYear: '2019',
    releaseDate: '2019-05-30',
    rating: '8.5',
    language: 'KO',
    runtime: '133 min',
    genres: 'Comedy, Thriller, Drama',
    poster:
      'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
    overview:
      'Greed and class discrimination threaten a newly formed symbiotic relationship between two families.',
  },
  {
    id: 9,
    title: 'Top Gun: Maverick',
    releaseYear: '2022',
    releaseDate: '2022-05-24',
    rating: '8.2',
    language: 'EN',
    runtime: '131 min',
    genres: 'Action, Drama',
    poster:
      'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/odJ4hx6g6vBt4lBWKFD1tI8WS4x.jpg',
    overview:
      'Maverick confronts the ghosts of his past while training elite graduates for a dangerous mission.',
  },
  {
    id: 10,
    title: 'The Grand Budapest Hotel',
    releaseYear: '2014',
    releaseDate: '2014-02-26',
    rating: '8.0',
    language: 'EN',
    runtime: '100 min',
    genres: 'Comedy, Drama',
    poster:
      'https://image.tmdb.org/t/p/w500/eWdyYQreja6JGCzqHWXpWHDrrPo.jpg',
    backdrop:
      'https://image.tmdb.org/t/p/w1280/5FPUoQtnNC0C0YZ7sUeTLq6eZqa.jpg',
    overview:
      'A hotel concierge and his lobby boy become embroiled in the theft and recovery of a priceless painting.',
  },
]

export const fallbackMovies = [...baseMovies, ...baseMovies.map((movie) => ({
  ...movie,
  id: movie.id + 100,
  title: `${movie.title} Collection`,
}))]

export const fallbackMovieDetails = Object.fromEntries(
  fallbackMovies.map((movie) => [movie.id, movie]),
)
