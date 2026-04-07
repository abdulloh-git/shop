import { Route, Routes } from "react-router-dom"
import Navbar from "./pages/Navbar/Navbar"
import Home from "./pages/Home/Home"
import "./components/scss/main.scss"
import New from "./pages/New/New"
import Male from "./pages/Male/Male"
import Female from "./pages/Female/Female"
import Sales from "./pages/Sales/Sales"

const App = () => {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/New" element={<New />} />
                <Route path="/Male" element={<Male />} />
                <Route path="/Female" element={<Female />} />
                <Route path="/Sales" element={<Sales />} />
            </Routes>
        </>
    )
}

export default App