import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './styles/global.css'
import './styles/animations.css'

export const createRoot = ViteReactSSG({ routes })
