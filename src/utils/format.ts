export function formatPhone(phone: string): string {
	if (!phone) {
		return ''
	}
	return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

export function formatMoney(amount: number, decimals: number = 2): string {
	return amount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

export function formatDate(date: Date | number, format = 'YYYY-MM-DD HH:mm:ss'): string {
	const d: Date = typeof date === 'number' ? new Date(date) : date
	const year: number = d.getFullYear()
	const month: string = String(d.getMonth() + 1).padStart(2, '0')
	const day: string = String(d.getDate()).padStart(2, '0')
	const hours: string = String(d.getHours()).padStart(2, '0')
	const minutes: string = String(d.getMinutes()).padStart(2, '0')
	const seconds: string = String(d.getSeconds()).padStart(2, '0')
	return format.replace('YYYY', String(year)).replace('MM', month).replace('DD', day).replace('HH', hours).replace('mm', minutes).replace('ss', seconds)
}

export function formatFileSize(bytes: number): string {
	if (bytes === 0) {
		return '0 B'
	}
	const k: number = 1024
	const sizes: Array<string> = ['B', 'KB', 'MB', 'GB', 'TB']
	const i: number = Math.floor(Math.log(bytes) / Math.log(k))
	return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`
}
