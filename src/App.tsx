import Layout from './Layout';
import Recognition from './components/Recognition';
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Recognition />} />
          <Route path="about" element={<h1>About Page</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App