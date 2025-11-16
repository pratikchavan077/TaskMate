import React from 'react'
import { useState } from 'react'

const AddTask = ({taskList,setTaskList,task,setTask}) => {

    const handleSubmit = (e) => {
        e.preventDefault()
        if(task.id){
            const date = new Date();
            const updatedTaskList = taskList.map((elem) => ( elem.id === task.id ? {id:task.id,name:task.name,time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} : elem))
            setTaskList(updatedTaskList)
           setTask({})
        }
        else{
            const date = new Date();
            const newTask = {
            id:date.getTime(),
            name:e.target.task.value,
            time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
            }
            setTaskList([...taskList,newTask])
        }
        setTask({})
    }
  return (
    <section className='addTask'>
        <form onSubmit={handleSubmit}>
            <input type="text" name='task' value={task.name || ""} onChange={e => setTask({...task,name:e.target.value})} autoComplete='off' placeholder='Add Task' maxLength="25" />
            <button type='submit'>{task.id ? "Update":"Add"}</button>
        </form>
    </section>
  )
}

export default AddTask