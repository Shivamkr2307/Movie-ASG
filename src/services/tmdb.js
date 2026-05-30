import axios from 'axios'
import { fallbackMovieDetails, fallbackMovies } from '../data/fallbackMovies'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const API_BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'

const tmdb = axios.create({
  baseURL: API_BASE_URL,
  params: {
    api_key: API_KEY,
  },
})

function normalizeMovie(movie) {
  return {
    id: movie.id,
    title: movie.title || movie.name || 'Untitled',
    overview: movie.overview || 'No overview is available for this movie yet.',
    poster: movie.poster_path ? `${IMAGE_BASE_URL}/w500${movie.poster_path}` : '',
    backdrop: movie.backdrop_path
      ? `${IMAGE_BASE_URL}/w1280${movie.backdrop_path}`
      : '',
    releaseDate: movie.release_date || movie.first_air_date || '',
    releaseYear: (movie.release_date || movie.first_air_date || '').slice(0, 4),
    rating: Number(movie.vote_average || 0).toFixed(1),
    language: (movie.original_language || 'N/A').toUpperCase(),
    genres: movie.genres?.map((genre) => genre.name).join(', ') || 'Drama',
    runtime: movie.runtime ? `${movie.runtime} min` : 'N/A',
  }
}

function fallbackPage(page) {
  const pageSize = 10
  const startIndex = (page - 1) * pageSize
  return {
    results: fallbackMovies.slice(startIndex, startIndex + pageSize),
    totalPages: Math.ceil(fallbackMovies.length / pageSize),
  }
}

function assertApiKey() {
  if (!API_KEY) {
    throw new Error(
      'Add VITE_TMDB_API_KEY to a .env file to use live TMDB data. Showing curated demo movies for now.',
    )
  }
}

export async function getTrendingMovies(page = 1) {
  try {
    assertApiKey()
    const { data } = await tmdb.get('/trending/movie/week', {
      params: { page },
    })

    return {
      results: data.results.map(normalizeMovie),
      totalPages: Math.min(data.total_pages || 1, 500),
    }
  } catch (error) {
    if (!API_KEY) return fallbackPage(page)
    throw new Error(
      error.response?.data?.status_message ||
        'Unable to load trending movies. Please try again.',
      { cause: error },
    )
  }
}

export async function searchMovies(query, page = 1) {
  try {
    assertApiKey()
    const { data } = await tmdb.get('/search/movie', {
      params: {
        query,
        page,
        include_adult: false,
      },
    })

    return {
      results: data.results.map(normalizeMovie),
      totalPages: Math.min(data.total_pages || 1, 500),
    }
  } catch (error) {
    if (!API_KEY) {
      const lowerQuery = query.toLowerCase()
      const filteredMovies = fallbackMovies.filter((movie) =>
        movie.title.toLowerCase().includes(lowerQuery),
      )

      return {
        results: filteredMovies,
        totalPages: 1,
      }
    }

    throw new Error(
      error.response?.data?.status_message ||
        'Search failed. Please check your connection and try again.',
      { cause: error },
    )
  }
}

export async function getMovieDetails(movieId) {
  try {
    assertApiKey()
    const { data } = await tmdb.get(`/movie/${movieId}`)
    return normalizeMovie(data)
  } catch (error) {
    const fallbackDetails = fallbackMovieDetails[movieId]
    if (!API_KEY && fallbackDetails) return fallbackDetails

    throw new Error(
      error.response?.data?.status_message ||
        'Unable to load movie details. Please try again.',
      { cause: error },
    )
  }
}
