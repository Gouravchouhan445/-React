// import React, {useEffect, useState} from 'react'

// function Day22(){
//     const [users, setUsers] = useState([]);
//     useEffect(() =>{
//         fetch("https://jsonplaceholder.typicode.com/users")
//         .then((res)=> res.json())
//         .then((data)=> setUsers(data))
//         .catch((err) => console.log(err));
        
//     },[]);
//   return (
//     <div>
//         <h1>Users List</h1>
//     {users.length === 0 ? (
//         <p>Loading...</p>
//     ) : (
//         <ul>
//             {users.map((user)=>(
//                 <li key={user.id}>
//                     {user.name} - {user.email}
//                 </li>
//             ))}
//         </ul>
//     )}
//     </div>
//   );
// }
// export default Day22