import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ItemsProvider from './components/ItemsProvider'
import Home from './pages/Home'
import Statistics from './pages/Statistics'
import Contact from './pages/Contact'
import GameDetail from './pages/GameDetail'
import AddEntry from './pages/AddEntry'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <ItemsProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="contact" element={<Contact />} />
            <Route path="items/:id" element={<GameDetail />} />
            <Route path="items/add" element={<AddEntry />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </ItemsProvider>
  )
}
