import { Routes, Route, BrowserRouter } from 'react-router-dom';
import HomeLayout from './HomeLayout';
import Home from './pages/Home/Home';
import Category from './pages/Category/Category';
import Rating from './pages/Rating/Rating';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Category />} />
          <Route path="/rating" element={<Rating />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;