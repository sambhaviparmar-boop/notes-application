import { useState } from 'react'

const App = () => {

   const [title, settitle] = useState('')
   const [details, setDetails] = useState('')
   const [task, setTask] = useState([])
  
  const submitHandler =(e) =>{
    e.preventDefault()
     
    const copyTask = [...task];
     copyTask.push({title,details})

     setTask(copyTask);
     

     settitle('')
     setDetails('')
  }

  const deleteNote =(idx) =>{
    const copyTask = [...task];

    copyTask.splice(idx,1)

    setTask(copyTask)
  }







  return (
    <div className='h-screen lg:flex bg-black text-white '>

      <form onSubmit={ (e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2  flex-col items-start p-10 '> 
      <h1 className='text-3xl font-bold'>Add Notes</h1>
        
          <input
           type="text" 
          placeholder='Enter Notes Heading'
          className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
          value= {title}
          onChange={(e) =>{
            settitle(e.target.value)
          }}
          />

          <textarea 
          type= 'text' 
          className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
          placeholder='Write Details'

             value={details}
            onChange ={(e) =>{
              setDetails(e.target.value)
            }}>
          </textarea>


          <button className='bg-white active:scale-95 font-medium w-full outline-none text-black px-5 py-2 '>Submit Notes</button>

      </form>

      <div className=' lg:w-1/2 p-10 lg:border-l-2 '>

      <h1 className='text-3xl font-bold'>Your Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto '>
         {task.map(function(elem,idx){
         return <div key={idx} className='flex bg-gray-400 justify-between flex-col items-start h-70 w-80 rounded-xl text-black bg-cover  py-9 px-4 ]'>
          <div>
         <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
         <p className='mt-2 leading-tight text-xs font-medium text-gray-600'>{elem.details}</p>
         </div>
          <button onClick={() => {deleteNote(idx)}} className='h-7 w-67 m-2 p-2 rounded-2xl active:scale-95 bg-red-500 text-xs text-white '>Delete</button>
         </div>
         })}

        </div>
      </div>
    </div>
  )
}

export default App
