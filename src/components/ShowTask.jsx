import React from 'react'

const ShowTask = ({taskList,setTaskList,task,setTask}) => {
    //const tasks = [{id:10001,name:"Task A",time:"time"},{id:10002,name:"Task B",time:"time"},{id:10003,name:"Task C",time:"time"}]
    const handleEdit = (id) => {
        const selectedTask = taskList.find(elem => elem.id === id)
        setTask(selectedTask)
    }
    const handleDelete = (id) => {
        const updatedTaskList = taskList.filter(elem => elem.id !== id)
        setTaskList(updatedTaskList)
    }
    return (
    <section className='showTask'>
        <div className='head'>
            <div>
                <span className='title'>Todo</span>
                <span className='count'>{taskList.length}</span>
            </div>
            <button  onClick={() => setTaskList([])} className='clearAll'>Clear All</button>
        </div>
        <ul>
            { taskList.map((elem) => (
                <li key={elem.id}>
                    <p>
                        <span className='name'>{elem.name}</span>
                        <span className='time'>{elem.time}</span>
                    </p>
                    <i onClick={() => handleEdit(elem.id)} className='bi bi-pencil-square'></i>
                    <i onClick={() => handleDelete(elem.id)} className='bi bi-trash'></i>
                </li>
            )) }
            {/* <li>
                <p>
                    <span className='name'>Task A</span>
                    <span className='time'>Time</span>
                </p>
                <i className='bi bi-pencil-square'></i>
                <i className='bi bi-trash'></i>
            </li> */}
        </ul>
    </section>
  )
}

export default ShowTask
