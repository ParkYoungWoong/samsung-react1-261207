import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import type { Todo } from '@/types/todo'
import { useState } from 'react'
import { nanoid } from 'nanoid'

const todoApi = axios.create({
  baseURL: 'https://asia-northeast3-heropy-api.cloudfunctions.net/api/todos',
  headers: {
    'content-type': 'application/json',
    apikey: 'KDT8_bcAWVpD8',
    username: 'KDT8_ParkYoungWoong'
  }
})

export default function Todos() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const { data: todos } = await todoApi.get('/')
      return todos
    }
    // staleTime: 0
  })
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 3000))
      await todoApi.post('/', { title })
      setTitle('')
    },
    onMutate: () => {
      // 낙관적 업데이트(Optimistic Update)!
      const todo = {
        // id: Date.now().toString() + Math.random().toString(),
        id: nanoid(10),
        title
      } as Todo
      const prevTodos = queryClient.getQueryData<Todo[]>(['todos'])
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(['todos'], [todo, ...prevTodos])
      }
      return prevTodos
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos']
      }) // 무효화시켜서 다시 가져오기!
    },
    onError: (_error, _data, prevTodos) => {
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(['todos'], prevTodos)
        alert(
          '항목을 추가하고 나서 문제가 발생했고, 그래서 항목을 제거했습니다. 죄송합니다. 잠시 후에 다시 시도하세요.'
        )
        return
      }
      alert('문제가 발생했습니다. 잠시 후에 다시 시도하세요.')
    },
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
        <button type="submit">{isPending ? '추가 중...' : '추가'}</button>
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
