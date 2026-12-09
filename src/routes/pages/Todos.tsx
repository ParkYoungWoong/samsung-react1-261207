import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export default function Todos() {
  useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const { data: todos } = await axios.get(
        'https://asia-northeast3-heropy-api.cloudfunctions.net/api/todos',
        {
          headers: {
            'content-type': 'application/json',
            apikey: 'KDT8_bcAWVpD8',
            username: 'KDT8_ParkYoungWoong'
          }
        }
      )
      return todos
    }
  })

  return <></>
}
