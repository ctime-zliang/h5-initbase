import type { TUserInfo } from '@/services/user/user'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type TUserState = {
	token: string | null
	userInfo: TUserInfo | null
	isLogin: boolean
	setToken: (token: string) => void
	setUserInfo: (userInfo: TUserInfo) => void
	login: (token: string, userInfo: TUserInfo) => void
	logout: () => void
	updateUserInfo: (userInfo: Partial<TUserInfo>) => void
}

export const useUserStore = create<TUserState>()(
	persist(
		(set, get) => ({
			token: null,
			userInfo: null,
			isLogin: false,
			setToken: (token: string): void => {
				set({ token, isLogin: !!token })
			},
			setUserInfo: (userInfo: TUserInfo): void => {
				set({ userInfo })
			},
			login: (token: string, userInfo: TUserInfo): void => {
				set({
					token,
					userInfo,
					isLogin: true,
				})
			},
			logout: (): void => {
				set({
					token: null,
					userInfo: null,
					isLogin: false,
				})
			},
			updateUserInfo: (newUserInfo: Partial<TUserInfo>): void => {
				const currentUserInfo: TUserInfo | null = get().userInfo
				if (currentUserInfo) {
					set({
						userInfo: {
							...currentUserInfo,
							...newUserInfo,
						},
					})
				}
			},
		}),
		{
			name: 'user-storage',
			storage: createJSONStorage((): Storage => {
				return localStorage
			}),
			partialize: (
				state: TUserState
			): {
				token: string | null
				userInfo: TUserInfo | null
				isLogin: boolean
			} => {
				return {
					token: state.token,
					userInfo: state.userInfo,
					isLogin: state.isLogin,
				}
			},
		}
	)
)

export const useToken = (): string | null => {
	return useUserStore(state => state.token)
}
export const useUserInfo = (): TUserInfo | null => {
	return useUserStore(state => state.userInfo)
}
export const useIsLogin = (): boolean => {
	return useUserStore(state => state.isLogin)
}
