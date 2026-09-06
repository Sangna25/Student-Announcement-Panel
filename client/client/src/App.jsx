import { Outlet } from "react-router-dom"
import { NavBar } from "./components/NavBar"
import { Footer } from "./components/Footer"

export default function App() {
  

  return (
    <div className="app">
      <NavBar>

      </NavBar>
     <main className="content">
      <Outlet >

      </Outlet>
     </main>
     <Footer>
      
     </Footer>
    </div>
  )
}


