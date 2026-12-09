import { useState } from 'react'
import { useReadTodos, useCreateTodo } from '@/hooks/todo'
import TodoItem from '@/components/todos/TodoItem'

export default function Todos() {
  const [title, setTitle] = useState('')
  const { data: todos, isLoading } = useReadTodos()
  const { mutateAsync, isPending } = useCreateTodo()

  return (
    <>
      <form
        onSubmit={async e => {
          e.preventDefault()
          await mutateAsync(title)
          setTitle('')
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
          <TodoItem
            key={todo.id}
            todo={todo}
          />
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
