import { useMovieStore } from '@/stores/movie'
import { useShallow } from 'zustand/shallow'

export function useMovie() {
  return useMovieStore(
    useShallow(state => {
      return {
        searchText: state.searchText,
        // movies: state.movies,
        setSearchText: state.setSearchText,
        fetchMovies: state.fetchMovies
      }
    })
  )
}
