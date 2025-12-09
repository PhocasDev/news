import React, { useEffect,useState } from 'react'

const Uses = () => {
    const[Posts,setPosts]=useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts?userId=1")

            .then((response) => response.json())
            .then((date) => setPosts(date))
            .catch((error) => console.log(error))      
    },[])
  return (
    <div>
      <h1>User Poster</h1>
      {Posts.map((post)=>(
        <div key={post.id}>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
        </div>
      )
    )}
    </div>
  );
};

export default Uses

