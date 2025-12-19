import { About } from '@/pages/about'
import { Home } from '@/pages/home'
import { Login } from '@/pages/login'
import { NotFound } from '@/pages/notFound'
import { User } from '@/pages/user'
import type { RouteObject } from 'react-router-dom'

export type TRouteMeta = {
	title?: string
	requiresAuth?: boolean
	keepAlive?: boolean
}

export type TRouteConfig = {
	meta?: TRouteMeta
	children?: Array<TRouteConfig>
} & Omit<RouteObject, 'children'>

export const routes: Array<TRouteConfig> = [
	{
		path: '/',
		element: <Home />,
		meta: {
			title: '首页',
			requiresAuth: false,
		},
	},
	{
		path: '/login',
		element: <Login />,
		meta: {
			title: '登录',
			requiresAuth: false,
		},
	},
	{
		path: '/about',
		element: <About />,
		meta: {
			title: '关于',
			requiresAuth: false,
		},
	},
	{
		path: '/user',
		element: <User />,
		meta: {
			title: '用户中心',
			requiresAuth: true,
		},
	},
	{
		path: '*',
		element: <NotFound />,
		meta: {
			title: '404',
			requiresAuth: false,
		},
	},
]

export default routes
