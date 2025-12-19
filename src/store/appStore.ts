import { create } from 'zustand'

export enum EGlobalTheme {
	LIGHT = 'LIGHT',
	DARK = 'DARK',
}

export enum ELocalLanguage {
	ZH_CN = 'zh-CN',
	EN_US = 'en-US',
}

type TAppState = {
	loading: boolean
	theme: EGlobalTheme
	locale: ELocalLanguage
	setLoading: (loading: boolean) => void
	setTheme: (theme: EGlobalTheme) => void
	setLocale: (locale: ELocalLanguage) => void
	toggleTheme: () => void
}

export const useAppStore = create<TAppState>()((set, get) => {
	return {
		loading: false,
		theme: EGlobalTheme.LIGHT,
		locale: ELocalLanguage.ZH_CN,
		setLoading: (loading: boolean): void => {
			set({ loading })
		},
		setTheme: (theme: EGlobalTheme): void => {
			set({ theme })
		},
		setLocale: (locale: ELocalLanguage): void => {
			set({ locale })
		},
		toggleTheme: (): void => {
			const currentTheme: EGlobalTheme = get().theme
			set({ theme: currentTheme === EGlobalTheme.LIGHT ? EGlobalTheme.DARK : EGlobalTheme.LIGHT })
		},
	}
})

export const useLoading = (): boolean => {
	return useAppStore(state => state.loading)
}
export const useTheme = (): EGlobalTheme => {
	return useAppStore(state => state.theme)
}
export const useLocale = (): ELocalLanguage => {
	return useAppStore(state => state.locale)
}
