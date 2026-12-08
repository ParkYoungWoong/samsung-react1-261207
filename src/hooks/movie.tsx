import { useQuery } from '@tanstack/react-query'
import type { Movie } from '@/types/movie'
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

export function useMovies() {
  const searchText = useMovieStore(s => s.searchText)
  const fetchMovies = useMovieStore(s => s.fetchMovies)

  return useQuery<Movie[]>({
    queryKey: ['movies', searchText],
    queryFn: async () => {
      // await new Promise(resolve => setTimeout(resolve, 2000))
      return fetchMovies()
    },
    staleTime: 1000 * 60 * 60,
    enabled: Boolean(searchText),
    placeholderData: prev => prev
  })
}
