import { createBrowserRouter } from 'react-router-dom'
import AppShell from '../common/components/AppShell'
import TodoPage from '../pages/TodoPage'
import { adminRoutes } from './admin'

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <TodoPage /> },
      ...adminRoutes,
    ],
  },
])
