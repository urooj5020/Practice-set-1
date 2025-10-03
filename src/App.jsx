import { use, useEffect, useState } from 'react'
import NavBar from './components/NavBar'
import Footer from './components/footer'
import Card from './components/card'
function App() {
   const[post, setpost] = useState([])
  
  
  const prfunc = async () => {
    const Promise = fetch('https://jsonplaceholder.typicode.com/posts')
    const response = await Promise
    const data = await response.json()
    console.log(data);
    setpost(data)
  }
  useEffect(() => {
    prfunc()
  }, [])

  return (
    <>
      <NavBar />
       <div className='card-container'>
        {post.slice(0,4).map((post) => (
          <Card 
            key={post.id} 
            title={post.title} 
            desc={post.body} 
            userId={post.userId} 
          />
        ))}
      </div>
      <div className='card-container'>
        {post.slice(4,8).map((post) => (
          <Card 
            key={post.id} 
            title={post.title} 
            desc={post.body} 
            userId={post.userId} 
          />
        ))}
      </div>
      <Footer />
    </>
  )
}

export default App
