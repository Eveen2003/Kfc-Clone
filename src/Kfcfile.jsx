import { Component } from "react";
import NavBar from "./components/NavBar.jsx";
import Menu from "./components/Menu.jsx";
import About from "./components/About.jsx";
import Footer from "./components/Footer.jsx";
// import Footer from "./Footer.jsx";
export default class Kfcfile extends Component
{
    render()
    {
        return<>
        <div style={{overflow:"hidden",display:"flex",flexDirection:"column",alignItems:"center"}}>
            <NavBar/>
            <Menu/>
            <About/>
            <Footer/>
        </div>
        </>
    }
}