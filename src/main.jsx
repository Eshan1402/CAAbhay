import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import App from './App.jsx'
import './index.css'

gsap.registerPlugin(ScrollTrigger)

// The build fills #root with the finished page; the dev server leaves it empty.
const root = document.getElementById('root'), app = <StrictMode><App /></StrictMode>
if (root.firstChild) hydrateRoot(root, app)
else createRoot(root).render(app)
