import type { Todo } from '@/types/todo'
import { useState } from 'react'
import { useUpdateTodo } from '@/hooks/todo'

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [inputText, setInputText] = useState(todo.title)

  function onEditMode() {
    setIsEditing(true)
  }
  function offEditMode() {
    setIsEditing(false)
    setInputText(todo.title)
  }
  function saveTodo() {}
  function deleteTodo() {}

  return (
    <li>
      {isEditing ? (
        <div>
          <input
            value={inputText}
            onChange={e => setInputText(e.target.value)}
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
