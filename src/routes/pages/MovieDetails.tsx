import { useLoaderData, useNavigate } from 'react-router'
import Modal from '@/components/Modal'

export default function MovieDetails() {
  const navigate = useNavigate()
  const movie = useLoaderData()

  return (
    <Modal onClose={() => navigate('/movies')}>
      {movie && (
        <>
          <h1>{movie.Title}</h1>
          <img
            src={movie.Poster}
            alt={movie.Title}
          />
        </>
      )}
    </Modal>
  )
}
