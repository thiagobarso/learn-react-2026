import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createElement } from 'react'
import './index.css'

const reactElement = <h1>Hello from JSX!</h1>

function MyAwesomeNavBar() {
  return (
    <h1>Uma navbar legal aqui</h1>
  )
}

function MainContent() {
  return (
    <h1>React is great!</h1>
  )
}

createRoot(document.getElementById('root')).render(
  <>
    <MyAwesomeNavBar />
    <MainContent />
  </>
)
