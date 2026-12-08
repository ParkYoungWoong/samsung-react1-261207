import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import type { MoviesResponse } from '@/types/movie'

export const useMovieStore = create(
  combine(
    {
      searchText: ''
      // movies: [] as Movie[]
    },
    (set, get) => {
      return {
        setSearchText(searchText: string) {
          set({ searchText })
        },
        async fetchMovies() {
          const { searchText } = get()
          const res = await fetch(
            `https://omdbapi.com/?apikey=9d38c929&s=${searchText}`
          )
          const data: MoviesResponse = await res.json()
          const movies = data.Response === 'True' ? data.Search : []
          // set({ movies })
          return movies
        }
      }
    }
  )
)
