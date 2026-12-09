import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import type { Todo } from '@/types/todo'
import { nanoid } from 'nanoid'

const todoApi = axios.create({
  baseURL: 'https://asia-northeast3-heropy-api.cloudfunctions.net/api/todos',
  headers: {
    'content-type': 'application/json',
    apikey: 'KDT8_bcAWVpD8',
    username: 'KDT8_ParkYoungWoong'
  }
})

export function useReadTodos() {
  return useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const { data: todos } = await todoApi.get('/')
      return todos
    }
    // staleTime: 0
  })
}

export function useCreateTodo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (title: string) => {
      // await new Promise(resolve => setTimeout(resolve, 3000))
      await todoApi.post('/', { title })
    },
    onMutate: title => {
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
        // return alert('항목을 추가하고 나서 문제가 발생했고, 그래서 항목을 제거했습니다. 죄송합니다. 잠시 후에 다시 시도하세요.')
      }
      alert('문제가 발생했습니다. 잠시 후에 다시 시도하세요.')
    },
    onSettled: () => {}
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (todo: Todo) => {
      // await new Promise(resolve => setTimeout(resolve, 3000))
      await todoApi.put(`/${todo.id}`, {
        title: todo.title,
        done: todo.done
      })
    },
    onMutate: todo => {
      const prevTodos = queryClient.getQueryData<Todo[]>(['todos'])
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(
          ['todos'],
          prevTodos.map(t => (t.id === todo.id ? todo : t))
        )
      }
      return prevTodos
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos']
      })
    },
    onError: (error, _todo, prevTodos) => {
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(['todos'], prevTodos)
      }
      alert(error.message || '문제가 발생했습니다. 잠시 후에 시도하세요.')
    },
    onSettled: () => {}
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (todo: Todo) => {
      await new Promise(resolve => setTimeout(resolve, 3000))
      await todoApi.delete(`/${todo.id}`)
      // return 123
    },
    onMutate: todo => {
      const prevTodos = queryClient.getQueryData<Todo[]>(['todos'])
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(
          ['todos'],
          prevTodos.filter(t => t.id !== todo.id)
        )
      }
      return prevTodos
    },
    // onSuccess: (_data, _todo, _prevTodos) => {
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['todos']
      })
    },
    onError: (error, _todo, prevTodos) => {
      if (prevTodos) {
        queryClient.setQueryData<Todo[]>(['todos'], prevTodos)
      }
      alert(error.message || '문제가 발생했습니다. 잠시 후에 시도하세요.')
    }
    // onSettled: (_data, _error, _todo, _prevTodos) => {}
  })
}
