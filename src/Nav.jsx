

export default function Nav({todosCount,toDoCompleted}) {
    return (

        <div> 
            <nav className='navHead'>
                 <p className="p">Total Todos : <span>{todosCount}</span> </p> 
                <h1 className='h1'>To Do App</h1>
                <p className="p">Completed Todos : <span>{toDoCompleted}</span> </p> 
            </nav>
        </div>
    )
}