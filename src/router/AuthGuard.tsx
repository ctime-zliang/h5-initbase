import React, { useEffect } from 'react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate, type NavigateFunction, type Location } from 'react-router-dom'
import { Toast } from 'antd-mobile'
import routes from './routes'
import type { TRouteConfig } from './routes'
import { useIsLogin } from '@/store/userStore'

type TAuthGuardProps = {
	children: ReactNode
}

function findRouteConfig(routes: Array<TRouteConfig>, pathname: string): TRouteConfig | undefined {
	for (const route of routes) {
		if (route.path === pathname) {
			return route
		}
		if (route.path && route.path.includes(':')) {
			const routeSegments: Array<string> = route.path.split('/')
			const pathSegments: Array<string> = pathname.split('/')
			if (routeSegments.length === pathSegments.length) {
				const isMatch: boolean = routeSegments.every((segment, index) => {
					if (segment.startsWith(':')) {
						return true
					}
					return segment === pathSegments[index]
				})
				if (isMatch) {
					return route
				}
			}
		}
		if (route.path && route.path.endsWith('*')) {
			const basePath: string = route.path.slice(0, -1)
			if (pathname.startsWith(basePath)) {
				return route
			}
		}
		if (route.children) {
			const found: TRouteConfig | undefined = findRouteConfig(route.children, pathname)
			if (found) {
				return found
			}
		}
	}
	return undefined
}

export function AuthGuard({ children }: TAuthGuardProps): React.ReactElement {
	const location: Location = useLocation()
	const navigate: NavigateFunction = useNavigate()
	const isLogin: boolean = useIsLogin()
	useEffect((): void => {
		const currentRoute: TRouteConfig | undefined = findRouteConfig(routes, location.pathname)
		if (currentRoute?.meta?.requiresAuth && !isLogin) {
			Toast.show({
				icon: 'fail',
				content: '请先登录',
			})
			navigate('/login', {
				replace: true,
				state: { from: location.pathname },
			})
			return
		}
		if (location.pathname === '/login' && isLogin) {
			navigate('/', { replace: true })
			return
		}
		if (currentRoute?.meta?.title) {
			document.title = currentRoute.meta.title
		}
	}, [location.pathname, isLogin, navigate])
	return <>{children}</>
}
