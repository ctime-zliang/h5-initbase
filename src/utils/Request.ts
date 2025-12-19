import axios from 'axios'
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios'
import { Toast } from 'antd-mobile'
import { useUserStore } from '@/store/userStore'

export type TApiResponse<T = unknown> = {
	code: number
	data: T
	message: string
}

export const request: AxiosInstance = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
	timeout: 10000,
	headers: {
		'Content-Type': 'application/json',
	},
})

request.interceptors.request.use(
	(config: InternalAxiosRequestConfig<any>): InternalAxiosRequestConfig<any> => {
		const token: string | null = useUserStore.getState().token
		if (token) {
			config.headers.Authorization = `Bearer ${token}`
		}
		return config
	},
	(error: AxiosError): Promise<AxiosError> => {
		console.error('请求错误:', error)
		return Promise.reject(error)
	}
)

request.interceptors.response.use(
	<T = unknown>(response: AxiosResponse<TApiResponse<T>>): Promise<T> => {
		const { code, data, message } = response.data
		if (code === 200 || code === 0) {
			return Promise.resolve(data)
		}
		Toast.show({
			icon: 'fail',
			content: message || '请求失败',
		})
		return Promise.reject(new Error(message || '请求失败'))
	},
	(error: AxiosError): Promise<AxiosError> => {
		if (error.response) {
			switch (error.response.status) {
				case 401: {
					Toast.show({ icon: 'fail', content: '未授权,请重新登录' })
					useUserStore.getState().logout()
					window.location.hash = '#/'
					break
				}
				case 403: {
					Toast.show({ icon: 'fail', content: '没有权限访问' })
					break
				}
				case 404: {
					Toast.show({ icon: 'fail', content: '请求的资源不存在' })
					break
				}
				case 500: {
					Toast.show({ icon: 'fail', content: '服务器错误' })
					break
				}
				default: {
					Toast.show({ icon: 'fail', content: '网络错误' })
				}
			}
		} else if (error.request) {
			Toast.show({ icon: 'fail', content: '网络连接失败' })
		}
		Toast.show({ icon: 'fail', content: '请求配置错误' })
		return Promise.reject(error)
	}
)

export class HttpRequest {
	static get<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return request.get(url, config)
	}

	static post<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		return request.post(url, data, config)
	}

	static put<T = unknown>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
		return request.put(url, data, config)
	}

	static delete<T = unknown>(url: string, config?: AxiosRequestConfig): Promise<T> {
		return request.delete(url, config)
	}
}
