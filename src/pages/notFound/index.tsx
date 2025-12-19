import React from 'react'
import { Button, ErrorBlock } from 'antd-mobile'
import { useNavigate, type NavigateFunction } from 'react-router-dom'
import styles from './index.module.less'

export function NotFound(): React.ReactElement {
	const navigate: NavigateFunction = useNavigate()
	return (
		<div className={styles.container}>
			<ErrorBlock status="empty" title="404" description="抱歉,您访问的页面不存在" />
			<div className={styles.buttonGroup}>
				<Button
					color="primary"
					onClick={(): void => {
						navigate('/')
					}}
				>
					返回首页
				</Button>
				<Button
					onClick={(): void => {
						navigate(-1)
					}}
				>
					返回上一页
				</Button>
			</div>
		</div>
	)
}
