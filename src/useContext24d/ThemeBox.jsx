import React, {useContext} from 'react'
import {ThemeContext} from "./ThemeContext"

function ThemeBox() {
const {theme, toggleTheme} = useContext(ThemeContext);

const boxStyle={
    padding: "20px",
    marginTop: "20px",
    borderRadius: "8px",
    textAlign: "center",
    height: "600px",
    fontSize:"100px",

    backgroundColor: theme === "light" ? "#f0f0f0" : "#333",
    color: theme === "light" ? "#000" : "#fff",
}

  return (
    <div style={boxStyle}>
        <p>This is a {theme} theme box {theme === "light" ? "🌝":"🌚" }</p>
        <button onClick={toggleTheme}>
            switch to {theme === "light" ? "Dark" : "Light" } theme 
        </button>
    </div>
  )

}
export default ThemeBox