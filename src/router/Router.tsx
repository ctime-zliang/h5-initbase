import { useRoutes } from 'react-router-dom'
import type { RouteObject } from 'react-router-dom'
import routes from './routes'
import { AuthGuard } from './AuthGuard'

export const Router = (): React.ReactElement => {
	const element: React.ReactElement | null = useRoutes(routes as Array<RouteObject>)
	return <AuthGuard>{element}</AuthGuard>
}
