import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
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
        },
        async fetchInfiniteMovies(page: unknown) {
          await new Promise(resolve => setTimeout(resolve, 2000))
          const { searchText } = get()
          const res = await fetch(
            `https://omdbapi.com/?apikey=9d38c929&s=${searchText}&page=${page}`
          )
          const data: MoviesResponse = await res.json()
          return data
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

export function useInfiniteMovies() {
  const searchText = useMovieStore(s => s.searchText)
  const fetchInfiniteMovies = useMovieStore(s => s.fetchInfiniteMovies)

  return useInfiniteQuery<MoviesResponse, Error, Movie[]>({
    queryKey: ['movies', searchText],
    queryFn: async ({ pageParam }) => {
      // await new Promise(resolve => setTimeout(resolve, 2000))
      return fetchInfiniteMovies(pageParam)
    },
    staleTime: 1000 * 60 * 60,
    enabled: Boolean(searchText),
    placeholderData: prev => prev,
    initialPageParam: 1,
    getNextPageParam: (_lastPage, pages) => {
      // const total = lastPage.Response === 'True' ? Number(lastPage.totalResults) : 0
      const total =
        pages[0].Response === 'True' ? Number(pages[0].totalResults) : 0
      const maxPageParam = Math.ceil(total / 10)
      const currentPageParam = pages.length
      if (currentPageParam < maxPageParam) {
        return currentPageParam + 1
      }
      return null // or undefined
    },
    select: data => {
      return data.pages.flatMap(page => {
        return page.Response === 'True' ? page.Search : []
      })
    }
  })
}
