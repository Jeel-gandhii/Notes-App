import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [desc, setdesc] = useState('')

  const [task, settask] = useState([])

  const submithandler = (e) => {
    e.preventDefault();

     if (title.trim() === '' || desc.trim() === '') {
      alert('Please enter both a title and description!');
      return;
    }

    const copyTask = [...task];
    copyTask.push({ title, desc });

    settask(copyTask)

    setdesc('')
    settitle('')
  }

  const deletenote=(idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1)
    settask(copyTask)
  }

  return (
    <div className="bg-black text-white min-h-screen w-screen">
      <div className='flex w-full h-screen'>

        {/* left sided */}
        <div className="w-1/2">
          <h1 className="text-white text-4xl font-bold p-7">Notes App</h1>
          <form onSubmit={(e) => { submithandler(e) }} className="flex flex-col gap-4 items-start p-4 max-w-md">
            <input
              type="text"
              placeholder="Enter Your Note Title Here"
              className="w-full p-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500"
              value={title}
              onChange={(e) => {
                settitle(e.target.value)
              }}
            />
            <textarea
              placeholder="Enter details Here"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-md outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={desc}
              onChange={(edesc) => {
                setdesc(edesc.target.value)
              }}
            ></textarea>
            <button
              className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold
             hover:bg-blue-700 transition duration-200
             focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
              Add Note
            </button>
          </form>
        </div>

        {/* Right side - Notes */}
        <div className="w-1/2 border-l-2 p-6 overflow-auto">
          <h1 className="text-2xl font-bold mb-6">Your Notes:</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {task.map(function(elem, idx){
               return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
              <div>
                <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight text-xs font-semibold text-gray-600'>{elem.desc}</p>
              </div>

              <button onClick={()=>{
                deletenote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
            })}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App