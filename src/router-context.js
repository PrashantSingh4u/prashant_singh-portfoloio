import { createContext, useContext } from 'react'

export const RouterContext = createContext({ path: '/', navigate: () => {} })

export const useRouter = () => useContext(RouterContext)

// "/projects/" -> "/projects", "" -> "/"
export const normalizePath = (p) => {
  const clean = (p || '/').replace(/\/+$/, '')
  return clean === '' ? '/' : clean
}
