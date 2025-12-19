import React from 'react'
import { useState } from 'react'
import { useNavigate, useLocation, type NavigateFunction, type Location } from 'react-router-dom'
import { Form, Input, Button, Toast } from 'antd-mobile'
import { EyeInvisibleOutline, EyeOutline } from 'antd-mobile-icons'
import styles from './index.module.less'
import { useRequest, useTitle } from 'ahooks'
import { UserAPI, type TUserLoginResponse } from '@/services/user/user'
import { useUserStore } from '@/store/userStore'

type TLoginFormValues = {
	username: string
	password: string
}

export function Login(): React.ReactElement {
	const navigate: NavigateFunction = useNavigate()
	const location: Location = useLocation()
	const { login } = useUserStore()
	const [form] = Form.useForm<TLoginFormValues>()
	const [visible, setVisible] = useState(false)

	useTitle('登录')

	const from: string = (location.state as { from?: string })?.from || '/'
	const { run: handleLogin, loading } = useRequest(
		async (values: TLoginFormValues): Promise<TUserLoginResponse> => {
			const response: TUserLoginResponse = await UserAPI.login(values)
			return response
		},
		{
			manual: true,
			onSuccess: (data: any): void => {
				login(data.token, data.userInfo)
				Toast.show({
					icon: 'success',
					content: '登录成功',
					duration: 1500,
				})
				window.setTimeout((): void => {
					navigate(from, { replace: true })
				}, 500)
			},
			onError: (error: Error): void => {
				const errorMessage: string = error instanceof Error ? error.message : '登录失败，请检查用户名和密码'
				Toast.show({
					icon: 'fail',
					content: errorMessage,
				})
			},
		}
	)
	const onFinish = async (values: TLoginFormValues): Promise<void> => {
		handleLogin(values)
	}
	return (
		<div className={styles.loginPage}>
			<div className={styles.loginPage_content}>
				<div className={styles.loginPage_logoSection}>
					<div className={styles.loginPage_logo}>👤</div>
					<h1 className={styles.loginPage_title}>欢迎登录</h1>
					<p className={styles.loginPage_subtitle}>请输入您的账号和密码</p>
				</div>
				<Form
					form={form}
					onFinish={onFinish}
					layout="vertical"
					className={styles.loginPage_form}
					footer={
						<Button
							type="submit"
							color="primary"
							size="large"
							block
							loading={loading}
							className={`${styles.loginPage_submitButton} ${loading ? styles.loginPage_submitButton__loading : ''}`}
						>
							登录
						</Button>
					}
				>
					<Form.Item
						name="username"
						label="用户名"
						rules={[
							{ required: true, message: '请输入用户名' },
							{ min: 3, message: '用户名至少3个字符' },
						]}
					>
						<Input placeholder="请输入用户名" clearable autoComplete="username" />
					</Form.Item>
					<Form.Item
						name="password"
						label="密码"
						rules={[
							{ required: true, message: '请输入密码' },
							{ min: 6, message: '密码至少6个字符' },
						]}
					>
						<div className={styles.loginPage_passwordWrapper}>
							<Input
								placeholder="请输入密码"
								type={visible ? 'text' : 'password'}
								clearable
								autoComplete="current-password"
								className={styles.loginPage_passwordInput}
							/>
							<div
								onClick={(): void => {
									setVisible(!visible)
								}}
								className={styles.loginPage_eyeIcon}
							>
								{visible ? <EyeOutline /> : <EyeInvisibleOutline />}
							</div>
						</div>
					</Form.Item>
				</Form>
			</div>
		</div>
	)
}
