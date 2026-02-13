import { useState } from "react"

function App() {
  const [color,setColor] = useState("olive")

  return (
    <div
      className='w-full h-screen duration-200'
      style={{ backgroundColor: color }}
    >
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0'>
        <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-4 py-2 rounded-xl'>
          <button
            onClick={() =>setColor("red")}
            className='outline-none px-4 py-2 rounded-full shadow-lg'
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>
          <button
            onClick={() =>setColor("black")}
            className='outline-none px-4 py-2 rounded-full shadow-lg'
            style={{ backgroundColor: "black" }}
          >
            black
          </button>
          <button
            onClick={() =>setColor("purple")}
            className='outline-none px-4 py-2 rounded-full shadow-lg'
            style={{ backgroundColor: "purple" }}
          >
            purple
          </button>
          <button
            onClick={() =>setColor("green")}
            className='outline-none px-4 py-2 rounded-full shadow-lg'
            style={{ backgroundColor: "green" }}
          >
            green
          </button>
          <button
            onClick={() =>setColor("yellow")}
            className='outline-none px-4 py-2 rounded-full shadow-lg'
            style={{ backgroundColor: "yellow" }}
          >
            Yellow
          </button>
        </div>
      </div>
    </div>
  );  
}

export default App
