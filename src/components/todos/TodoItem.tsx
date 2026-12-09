import type { Todo } from '@/types/todo'
import { useState } from 'react'
import { useUpdateTodo, useDeleteTodo } from '@/hooks/todo'

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [inputText, setInputText] = useState(todo.title)
  const { mutateAsync: mutateUpdateTodo } = useUpdateTodo()
  const { mutateAsync: mutateDeleteTodo } = useDeleteTodo()

  function onEditMode() {
    setIsEditing(true)
  }
  function offEditMode(title: string = todo.title) {
    setIsEditing(false)
    setInputText(title)
  }
  function saveTodo() {
    mutateUpdateTodo({
      ...todo,
      title: inputText
    })
    offEditMode(inputText)
  }
  function deleteTodo() {
    mutateDeleteTodo(todo)
  }

  return (
    <li>
      {isEditing ? (
        <div>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing) return
              if (e.key === 'Enter') saveTodo()
              if (e.key === 'Escape') offEditMode()
            }}
          />
          <button onClick={() => offEditMode()}>취소</button>
          <button onClick={() => saveTodo()}>저장</button>
          <button onClick={() => deleteTodo()}>삭제</button>
        </div>
      ) : (
        <div>
          <input
            type="checkbox"
            checked={todo.done}
          />
          {todo.title}
          <button onClick={() => onEditMode()}>수정</button>
        </div>
      )}
    </li>
  )
}
