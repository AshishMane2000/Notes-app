import React, { useState } from 'react'

const App = () => {
  const [title, settitle] = useState('');
  const [desc, setdesc] = useState('');
  const [task, settask] = useState([])
  const [editIndex, seteditIndex] = useState(null);


  const submithandler = (e) => {
    e.preventDefault()
    if (editIndex !== null) {
      // Update existing note
      const copy = [...task];
      copy[editIndex] = { title, desc };
      settask(copy);
      seteditIndex(null);
    } else {
      // Add new note
      const copy = [...task]
      copy.push({ title, desc })
      settask(copy);
    }
    settitle('');
    setdesc('');
  }

  const editNote = (index) => {
    settitle(task[index].title);
    setdesc(task[index].desc);
    seteditIndex(index);
  }

  const cancelEdit = () => {
    settitle('');
    setdesc('');
    seteditIndex(null);
  }

  const deleteNote = (index) => {
    const copy = [...task];
    copy.splice(index, 1);
    settask(copy);
  }

  return (
    <div className='h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white lg:flex '>

      <form action="" onSubmit={(e) => { submithandler(e) }} className="flex lg:w-1/2 items-start gap-4 flex-col p-10">

        <h1 className='text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent'>{editIndex !== null ? '✏️ Edit Note' : 'Notes App'}</h1>

        <input type="text" value={title} onChange={(e) => { settitle(e.target.value) }} className='font-bold outline-none px-5 w-full py-3 border-2 border-cyan-400 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/50' placeholder='Enter notes heading ' />

        <textarea value={desc} onChange={(e) => { setdesc(e.target.value) }} name="" id="" className='font-medium w-full px-5 py-3 border-2 border-cyan-400 rounded-lg bg-slate-700 text-white placeholder-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/50' cols="30" rows="10" placeholder='Enter notes content '></textarea>

        <div className='flex gap-3 w-full'>
          <button className='px-5 flex-1 py-3 border-2 border-cyan-400 rounded-lg text-slate-900 bg-gradient-to-r from-cyan-400 to-blue-400 font-bold hover:from-cyan-300 hover:to-blue-300 transition-all duration-200 shadow-lg hover:shadow-cyan-400/50'>{editIndex !== null ? 'Update Note' : 'Add Note'}</button>
          {editIndex !== null && (
            <button onClick={cancelEdit} type='button' className='px-5 flex-1 py-3 border-2 border-slate-500 rounded-lg text-white bg-slate-700 font-bold hover:bg-slate-600 transition-all duration-200 shadow-lg'>Cancel</button>
          )}
        </div>

      </form>


      <div className="lg:w-1/2 bg-gradient-to-br from-slate-800 to-slate-900 flex-wrap p-10 gap-5 overflow-hidden">
        <h3 className='text-3xl font-bold'>Your notes</h3>

        <div className="flex flex-wrap gap-6 mt-6 h-full overflow-auto">
          {task.map((elem, i) => {
            return (
            <div key={i} className="rounded-xl h-64 w-52 px-6 py-5 text-white shadow-xl border-2 border-cyan-400/50 flex flex-col justify-between hover:shadow-2xl hover:border-cyan-300 hover:scale-105 transition-all duration-300 relative overflow-hidden"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1517842645767-c0eb7e4ab7db?w=500&h=500&fit=crop')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}>
              {/* Dark overlay for text readability */}
              <div className='absolute inset-0 bg-gradient-to-br from-slate-900/40 to-slate-800/40'></div>
              
              <div className='relative z-10'>
                <h1 className='leading-tight text-xl font-bold text-cyan-300 truncate'>
                  {elem.title}
                </h1>
                <p className='mt-4 leading-relaxed font-medium text-slate-200 text-sm line-clamp-4 break-words'>{elem.desc}</p>
              </div>
              <div className='flex gap-2 mt-5 relative z-10'>
                <button onClick={() => editNote(i)} className='flex-1 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-bold shadow-md hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg transition-all duration-200 transform hover:scale-105'>Edit</button>
                <button onClick={() => deleteNote(i)} className='flex-1 py-2.5 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-lg font-bold shadow-md hover:from-rose-600 hover:to-pink-700 hover:shadow-lg transition-all duration-200 transform hover:scale-105'>Delete</button>
              </div>
            </div>)
          })
}


        </div>
      </div>
    </div>
  )
}

export default App