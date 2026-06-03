import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ProviderProps } from './type'

const queryClient = new QueryClient()

interface QueryProviderProps extends ProviderProps {}

const QueryProvider = ({ children }: QueryProviderProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      { children }
    </QueryClientProvider>
  )
}

export default QueryProvider