import React from 'react'
import { Button, Card, Toast } from 'antd-mobile'
import { useNavigate, type NavigateFunction } from 'react-router-dom'
import styles from './index.module.less'
import { useIsLogin, useUserStore } from '@/store/userStore'

export function Home(): React.ReactElement {
	const navigate: NavigateFunction = useNavigate()
	const isLogin: boolean = useIsLogin()
	const { login } = useUserStore()
	const handleMockLogin = (): void => {
		const mockToken: string = 'mock-token-' + Date.now()
		const mockUserInfo = {
			id: 1,
			username: '演示用户',
			email: 'demo@example.com',
			avatar: '',
			phone: '13800138000',
		}
		login(mockToken, mockUserInfo)
		Toast.show({
			icon: 'success',
			content: '登录成功',
		})
	}
	return (
		<div className={styles.homePage}>
			<Card title="首页">
				<div className={styles.homePage_content}>
					<h1>欢迎来到 H5 模板</h1>
					<p>这是一个基于 React 18 + antd-mobile 的移动端 H5 模板</p>
					<p>集成了 Zustand 全局状态管理</p>
					<p>当前登录状态: {isLogin ? '已登录 ✅' : '未登录 ❌'}</p>
					<div className={styles.homePage_buttonGroup}>
						{!isLogin && (
							<>
								<Button
									color="primary"
									fill="solid"
									onClick={(): void => {
										navigate('/login')
									}}
								>
									前往登录
								</Button>
								<Button color="primary" fill="outline" onClick={handleMockLogin}>
									模拟登录（演示）
								</Button>
							</>
						)}
						<Button
							color="primary"
							onClick={(): void => {
								navigate('/about')
							}}
						>
							关于页面
						</Button>
						<Button
							color="success"
							onClick={(): void => {
								navigate('/user')
							}}
						>
							用户页面
						</Button>
					</div>
				</div>
			</Card>
		</div>
	)
}
