
import './App.css'
import Dashboard from './pages/Dashboard/Dashboard'

function App() {


  return (
    <>
    <div className="bg-[rgba(108,92,231,0.09)] w-screen h-screen pb-4">

      <div className='h-[64px] px-[28px]   flex justify-between py-[14px] w-full bg-white p-3 '>

       <h1 className='text-2xl font-bold text-gray-800'>Finance Analyser</h1>

       <button className='flex items-center font-[600] text-[13.5px] py-[9px] px-[18px] bg-[var(--fa-violet)] text-white rounded-full max-h-[35px] hover:bg-[var(--fa-violet-l)]'> + Add Transaction</button>

      </div>

      <Dashboard/>
      

     
      <div className="cl"></div>
    </div>
    </>
  )
}

export default App
