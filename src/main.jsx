import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Header, Footer } from './components'
import { Home, Shop, Product, About, Contact } from './pages'
import './index.css'

function App() {
  const read = () => window.location.hash.slice(1) || '/'
  const [path, setPath] = useState(read)
  useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const [, route, id] = path.split('/')
  const page = route === 'shop' ? <Shop /> : route === 'product' ? <Product id={id} />
    : route === 'about' ? <About /> : route === 'contact' ? <Contact /> : <Home />
  return <><Header path={path} /><main key={path} className="page">{page}</main><Footer /></>
}
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
