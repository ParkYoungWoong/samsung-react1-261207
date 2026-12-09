import { useQuery, useMutation } from '@tanstack/react-query'
import axios from 'axios'
import type { Todo } from '@/types/todo'
import { useState } from 'react'

const todoApi = axios.create({
  baseURL: 'https://asia-northeast3-heropy-api.cloudfunctions.net/api/todos',
  headers: {
    'content-type': 'application/json',
    apikey: 'KDT8_bcAWVpD8',
    username: 'KDT8_ParkYoungWoong'
  }
})

export default function Todos() {
  const [title, setTitle] = useState('')
  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const { data: todos } = await todoApi.get('/')
      return todos
    }
  })
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async () => {
      await todoApi.post('/', { title })
    },
    onMutate: () => {},
    onSuccess: () => {},
    onError: () => {},
    onSettled: () => {}
  })

  return (
    <>
      <form
        onSubmit={e => {
          e.preventDefault()
          mutateAsync()
        }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button type="submit">추가</button>
      </form>
      {isLoading && <div>할 일 목록을 가져오는 중...</div>}
      <ul>
        {todos?.map(todo => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </>
  )
}

// async function fn() {
//   try {
//     await Promise.all([
//       todoApi.post('/', { title }),
//       async () => {
//         // onMutate
//       }
//     ])
//     // onSuccess
//   } catch (error) {
//     // onError
//   } finally {
//     // onSettled
//   }
// }
