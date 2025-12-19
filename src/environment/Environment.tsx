import React, { StrictMode } from 'react'
import ReactDOMClient from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { App } from '../App'

export class Environment {
	private _isInit: boolean
	constructor() {
		this._isInit = false
	}

	public init(): void {
		if (this._isInit) {
			return
		}
		this._isInit = true
		this.renderReactApp()
	}

	private renderReactApp(): void {
		ReactDOMClient.createRoot(document.getElementById('root') as HTMLElement).render(
			<StrictMode>
				<HashRouter>
					<App />
				</HashRouter>
			</StrictMode>
		)
	}
}

export const environment: Environment = new Environment()
