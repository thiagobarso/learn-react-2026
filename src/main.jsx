import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createElement } from 'react'
import './index.css'

const reactElement = <h1>Hello from JSX!</h1>

createRoot(document.getElementById('root')).render(reactElement)
