import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export const useUserStore = create(
  immer(
    combine(
      {
        user: {
          name: 'HEROPY',
          age: 85,
          contact: {
            number: '010-1234-5678',
            address: {
              city: 'Seoul',
              zip: '12345',
              email: ['thesecon@gmail.com', 'neo@heropy.dev']
            }
          }
        }
      },
      set => ({
        setUserFirstEmail(email: string) {
          set(state => {
            state.user.contact.address.email[0] = email
          })
          // const { user } = get()
          // user.contact.address.email[0] = email
          // set({
          //   user: {
          //     ...user,
          //     contact: {
          //       ...user.contact,
          //       address: {
          //         ...user.contact.address,
          //         email: [email, user.contact.address.email[1]]
          //       }
          //     }
          //   }
          // })
        }
      })
    )
  )
)
