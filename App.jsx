
import React, { useState } from 'react'
import './App.css'

function Todo() {

  const btn = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]



  const [todo, setTodo] = useState([])
  const [seat, setseat] = useState(0)
  const [task, settask] = useState("")
  const [st, setst] = useState("")
  const [et, setet] = useState("")
  const [dt, setdt] = useState("")
  const [msg, setmsg] = useState("")

  const [deleted, setdeleted] = useState([])

  function Add() {
    if (task.length == 0) {
      setmsg("plese enter the name")
    }

    else if (st.length == 0) {
      setmsg("plese enter the starting time ")
    }
    else if (et.length == 0) {
      setmsg("plese enter the end time ")
    }
    else if (dt.length == 0) {
      setmsg("plese enter the date ")
    }
    else {
      const as = [...todo, { task, seat, st, et, dt }]
      setTodo(as)
      console.log(as)
      setmsg("submited")
    }
  }

  function rem(index) {
    const f1 = todo.filter((_, ind) => ind !== index)
    setTodo(f1)

    const f2 = todo.find((_, ind) => ind === index)
    const ss = [...deleted, f2]
    setdeleted(ss)

  }

  function del(index) {
    const updatedDeleted = deleted.filter((_, ind) => ind !== index)
    setdeleted(updatedDeleted)
  }


  return (
    <>
      <h1><center> suri lib</center></h1>
      <div className="main">
        
<div className="ab">


        {btn.map((item) => <button style={{ background: deleted.some((ite) => ite.seat == item) ? "green" : "red" }} >{item}</button>)}
      </div>

        <div className="a">
          <h1>suri lib form</h1><br />
          <label htmlFor="n1">task</label><input type="text" placeholder='Name' onChange={(e) => settask(e.target.value)} /> <br />
          <label htmlFor="n1">Seat</label><input type="number" name="" id="k" placeholder='seat' onChange={(e) => setseat(e.target.value)} /> <br />
          <label htmlFor="n1">start time</label><input type="time" name="time" id="k" placeholder='Start time' onChange={(e) => setst(e.target.value)} /> <br />
          <label htmlFor="n1">End time</label><input type="time" name="time" id="k" placeholder='End time' onChange={(e) => setet(e.target.value)} /> <br />
          <label htmlFor="n1">Date</label><input type="date" name="" id="k" placeholder='Date' onChange={(e) => setdt(e.target.value)} /> <br />
          <button onClick={Add}>send</button>
        </div>
        <div className="b">
          <h1>panding</h1>
          <table border={1}>
            <tr><th>Name</th><th>Seat</th><th>Start tIME</th><th>End Time</th><th>Date</th><th>Button</th></tr>
            {
              todo.map((item, index) => <tr><td>{item.task}</td><td>{item.seat}</td><td>{item.st}</td><td>{item.et}</td><td>{item.dt}</td><td><button onClick={() => { rem(index) }} >complete</button></td></tr>)
            }
          </table>
        </div>
        <div className="c">
          <h1>confirm</h1>
          <table border={1}>
             <tr><th>Name</th><th>Seat</th><th>Start tIME</th><th>End Time</th><th>Date</th><th>Button</th></tr>
            {
              deleted.map((item, index) => <tr><td>{item.task}</td><td>{item.seat}</td><td>{item.st}</td><td>{item.et}</td><td>{item.dt}</td><td><button onClick={() => { del(index) }}>delete</button></td></tr>)
            }
          </table>
        </div>

      </div>
    </>
  )
}

export default Todo;
