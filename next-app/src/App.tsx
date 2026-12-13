import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import ItemsProvider from './components/ItemsProvider'
import Home from './views/Home'
import Statistics from './views/Statistics'
import Contact from './views/Contact'
import Messages from './views/Messages'
import Comparison from './views/Comparison'
import GameDetail from './views/GameDetail'
import AddEntry from './views/AddEntry'
import NotFound from './views/NotFound'

export default function App() {
  return (
    <ItemsProvider>
      <Router>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="statistics" element={<Statistics />} />
            <Route path="contact" element={<Contact />} />
            <Route path="messages" element={<Messages />} />
            <Route path="comparison" element={<Comparison />} />
            <Route path="items/:id" element={<GameDetail />} />
            <Route path="items/add" element={<AddEntry />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </ItemsProvider>
  )
}
