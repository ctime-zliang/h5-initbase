export function isMobile(): boolean {
	return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
}

export function isIOS(): boolean {
	return /iPad|iPhone|iPod/.test(navigator.userAgent)
}

export function isAndroid(): boolean {
	return /Android/.test(navigator.userAgent)
}

export function isWeChat(): boolean {
	return /MicroMessenger/i.test(navigator.userAgent)
}

export type TDeviceInfo = {
	isMobile: boolean
	isIOS: boolean
	isAndroid: boolean
	isWeChat: boolean
	userAgent: string
	screenWidth: number
	screenHeight: number
}
export function getDeviceInfo(): TDeviceInfo {
	return {
		isMobile: isMobile(),
		isIOS: isIOS(),
		isAndroid: isAndroid(),
		isWeChat: isWeChat(),
		userAgent: navigator.userAgent,
		screenWidth: window.screen.width,
		screenHeight: window.screen.height,
	}
}
