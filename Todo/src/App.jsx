import { useState, useEffect } from 'react'
import { FaEdit } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';
import Navbar from './components/Navbar.jsx'
import { v4 as uuidv4 } from 'uuid'
// import './App.css'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)


  useEffect(() => {

    if (localStorage.getItem("todos")) {

      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }

  }, [])


  const SaveToLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }


  const ToggleShowFinished = () => {
    setShowFinished(!showFinished)
  }


  const HandleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    SaveToLS()
  }

  const HandleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id
    });
    setTodos(newTodos)
    SaveToLS()
  }

  const HandleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    // console.log(todos)
    SaveToLS()

  }

  const HandleChange = (e) => {
    setTodo(e.target.value)

  }

  const HandleCheckbox = (e) => {
    let id = e.target.id;
    // console.log(id)
    let index = todos.findIndex(item => {
      return item.id === id;
    })
    // console.log(index)
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted
    setTodos(newTodos)
    // console.log(newTodos)
    SaveToLS()

  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto bg-violet-100 p-4 rounded-2xl m-5 h-[85vh] overflow-y-auto overflow-x-hidden">
        <h1 className='my-2 text-center font-bold text-[sm] min-[524px]:text-lg  sm:text-xl'>iTask - Manage your todos at one place</h1>
        <div className="AddTodos">
          <h2 className='text-sm sm:text-lg font-bold '>Add a Todo</h2>
          <div className="input flex items-center w-[100%] sm:w-[87%] xl:w-1/2 lg:w-10/12">
          <input onChange={HandleChange} value={todo} type="text" className='w-[80%] mr-6 p-1 rounded-md my-1 transition-all duration-150 ease-in border hover:border-black hover:bg-slate-50' autoFocus />
          <button onClick={HandleAdd} disabled={todo.length <= 3} className='bg-violet-800 font-semibold rounded-md p-2 py-1 hover:bg-violet-950 text-white disabled:bg-violet-900'>Save</button>
          </div>
        </div>
        <input onChange={ToggleShowFinished} type="checkbox" checked={showFinished} /> <span className='text-[13px] sm:text-[15px]'>Show Finished</span>

        <div className="todos my-4 flex flex-col gap-3 w-full">
          <h2 className='text-sm sm:text-lg font-bold mb-4'>Your Todos</h2>
          {todos.length === 0 && <div className="bg-slate-100 p-3 py-1 rounded-full w-fit text-[13px] sm:text-[15px]">No Todos to display</div>}

          {todos.map(item => {
            return ((showFinished) || !item.isCompleted) && (<div key={item.todo} className="todo flex items-center justify-between gap-2 w-full xl:w-1/2 lg:w-10/12">
              <div className="todoText flex items-center gap-3 w-[70%]">
                <input onChange={HandleCheckbox} id={item.id} type="checkbox" checked={item.isCompleted} />
                <p
                  className={`w-full bg-slate-100 p-3 py-1 rounded-lg break-words whitespace-normal text-[13px] sm:text-[15px] ${item.isCompleted ? "line-through" : ""}`}>{item.todo}
                </p>
              </div>
              <div className="btns space-x-3 flex items-center">
                <button onClick={(e) => { HandleEdit(e, item.id) }} className='bg-violet-800 font-semibold rounded-md p-2 py-1 hover:bg-violet-950 text-white'><FaEdit /></button>
                <button onClick={(e) => { HandleDelete(e, item.id) }} className='bg-violet-800 font-semibold rounded-md p-2 py-1 hover:bg-violet-950 text-white'><AiFillDelete /></button>
              </div>
            </div>)
          })}
        </div>

      </div >
    </>
  )
}

export default App
