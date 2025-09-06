import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';

const App = () => {
  const [num, setNum] = useState(12);
  const [type, setType] = useState("Linear")
  const [gradients, setGradients] = useState([])


  const getHexColorCode = () => {

    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padStart(6, "0");

    return `#${colorHex}`;

  }

  const generateGradient = () => {
    const colors = [];
    for (let i = 0; i < num; i++) {

      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const angle = Math.floor(Math.random() * 360);
      const angleString = `${angle}deg`;

      if (type === "linear") {
        colors.push(
          {
            gradient: `linear-gradient(${angleString}, ${color1}, ${color2})`,
            css: `background: linear-gradient(${angleString}, ${color1}, ${color2});`
          }
        )
      }
      else {
        colors.push(
          {
            gradient: `radial-gradient(circle, ${color1}, ${color2})`,
            css: `background: radial-gradient(circle, ${color1}, ${color2});`
          }
        )
      }

    }

    setGradients(colors);

  }
  const onCopy = (css) => {
    navigator.clipboard.writeText(css);
    toast.success("Gradient code  Copied", { position: "top-center", autoClose: 1000 })
  }

  useEffect(() => {

    generateGradient();

  }, [num, type])

  return (
    <div className='min-h-screen bg-white py-12'>

      <div className='w-9/12 mx-auto space-y-8 '>
        <div className='flex justify-between p-6 rounded-xl '
          style={{ background: getHexColorCode() }}
        >
          <h1 className='text-3xl font-bold'> 🎨 Gradient Generatot {num} {type}</h1>
          <div className='flex gap-4   '>
            <input type="text" className='bg-white border border-slate-300 rounded-lg w-[100px] p-2 '
              placeholder='12'
              value={num}
              onChange={(e) => setNum(Number(e.target.value))}
            />
            <select value={type} onChange={(e) => setType(e.target.value)} name=" " id="" className='bg-white border border-slate-300 rounded-lg w-[100px] p-2 bg-white border border-slate-300 rounded-lg w-[100px] p-2 '>
              <option value="linear">Liner</option>
              <option value="radial">Radial</option>
            </select>
            <button className='px-16 py-2 bg-rose-500 text-white rounded font-medium' onClick={generateGradient}>Generate</button>
          </div>
        </div>

        <div className='grid grid-cols-4 gap-4'>
          {
            gradients.map((item, index) => (
              <div
                key={index}
                className='h-[180px]  rounded-xl relative '
                style=
                {{ background: item.gradient }}
              >
                <button onClick={() => onCopy(item.css)} className='bg-black/50 hover:bg-black py-1 px-2 text-white rounded absolute bottom-3 right-3 text-[10px]'>copy</button>
              </div>
            ))
          }
        </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default App