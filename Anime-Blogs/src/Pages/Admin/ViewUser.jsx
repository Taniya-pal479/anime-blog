function ViewUser(){

    const users=[
        {id:'1',name:'random',email:'random@gmail.com',action:'comment'},
        {id:'1',name:'random',email:'random@gmail.com',action:'comment'},
        {id:'1',name:'random',email:'random@gmail.com',action:'comment'},
        {id:'1',name:'random',email:'random@gmail.com',action:'comment'},
        {id:'1',name:'random',email:'random@gmail.com',action:'comment'},
    ]
    return(
        <div className="users">
         <h2>All Users</h2>
        <div className="userTable">
           <table>
            <thead> 
                <tr> 
            <th className="col">#</th>
             <th className="col">Name</th>
              <th className="col">Email</th>
               <th className="col">Action</th>
               </tr>
               </thead>
               <tbody>
               { users.map((user)=>{
                  return (<tr>
                    <th>{user.id}</th>
                    <th>{user.name}</th>
                    <th>{user.email}</th>
                    <th><button className="action-btn">{user.action}</button> </th>
                </tr>)
               }) }
               </tbody>
           </table>
        </div>

        </div>
    )
}
export default ViewUser