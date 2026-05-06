import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createElement } from 'react'
import './index.css'

const reactElement = createElement("h1", null, "Hello from createElement");

createRoot(document.getElementById('root')).render(reactElement)
