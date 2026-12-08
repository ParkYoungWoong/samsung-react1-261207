import { create } from 'zustand'
import { combine } from 'zustand/middleware'

export type MoviesResponse = MoviesResponseSuccess | MoviesResponseFailure
export interface MoviesResponseSuccess {
  Search: Movie[]
  totalResults: string
  Response: 'True'
}
export interface MoviesResponseFailure {
  Error: string
  Response: 'False'
}
export interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export const useMovieStore = create(
  combine(
    {
      searchText: '',
      movies: [] as Movie[]
    },
    (set, get) => {
      return {
        setSearchText(searchText: string) {
          set({ searchText })
        },
        async fetchMovies(event: React.SubmitEvent<HTMLFormElement>) {
          event.preventDefault()
          const { searchText } = get()
          const res = await fetch(
            `https://omdbapi.com/?apikey=9d38c929&s=${searchText}`
          )
          const data: MoviesResponse = await res.json()
          set({
            movies: data.Response === 'True' ? data.Search : []
          })
        }
      }
    }
  )
)
