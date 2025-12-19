import { HttpRequest } from '@/utils/Request'

export type TUserInfo = {
	id: number
	username: string
	email: string
	avatar?: string
	phone?: string
}

export type TUserLoginParams = {
	username: string
	password: string
}

export type TUserLoginResponse = {
	token: string
	userInfo: TUserInfo
}

export type TUserUpdateParams = {
	email?: string
	avatar?: string
	phone?: string
}

export class UserAPI {
	static login(params: TUserLoginParams): Promise<TUserLoginResponse> {
		return HttpRequest.post<TUserLoginResponse>('/user/login', params)
	}

	static getUserInfo(): Promise<TUserInfo> {
		return HttpRequest.get<TUserInfo>('/user/info')
	}

	static updateUserInfo(data: TUserUpdateParams): Promise<TUserInfo> {
		return HttpRequest.put<TUserInfo>('/user/info', data)
	}

	static logout(): Promise<void> {
		return HttpRequest.post<void>('/user/logout')
	}
}
