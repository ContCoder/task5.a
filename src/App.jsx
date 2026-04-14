import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import Notification from './components/Notification'
import blogService from './services/blogs'
import Togglable from './components/Togglable'
import CreateBlogForm from './components/BlogsForm'

const App = () =>
{
  const [blogs, setBlogs] = useState([])
  const [notification, setNotification] = useState(null)
  const [className, setClassName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)

  useEffect(() =>
  {
    blogService.getAll().then(blogs =>
      setBlogs(blogs)
    )
  }, [])

  useEffect(() =>
  {
    const loggedUserJSON = window.localStorage.getItem('user')
    if (loggedUserJSON)
    {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const handleLogin = async (event) =>
  {
    event.preventDefault()
    setUsername('')
    setPassword('')
    console.log('login with', username, password)
    try
    {
      const token = await blogService.login({ username, password })
      console.log('token', token)
      blogService.setToken(token.token)
      setUser(token)
      window.localStorage.setItem('user', JSON.stringify(token))
      setNotification('login successful')
      setClassName('success')
      setTimeout(() =>
      {
        setNotification(null)
        setClassName('')
      }, 5000)
    }
    catch (exception)
    {
      console.log('error', exception)
      setNotification('wrong username or password')
      setClassName('error')
      setTimeout(() =>
      {
        setNotification(null)
        setClassName('')
      }, 5000)
    }

  }

  const hangleLogout = () =>
  {
    window.localStorage.removeItem('user')
    setUser(null)
  }

  const handleCreateBlog = async (blog) =>
  {
    var response = await blogService.addBlog(blog)
    console.log('response', response)
    if (response.status === 201)
    {
      const newBlogs = blogs.concat(response.data)
      console.log('blogs', newBlogs.map(b => b.id))
      setBlogs(newBlogs)
      setNotification(`a new blog ${response.data.title} by ${response.data.author} added`)
      setClassName('success')
      setTimeout(() =>
      {
        setNotification(null)
        setClassName('')
      }, 5000)
    }
  }

  const deleteBlog = async (blog) =>
  {
    if (window.confirm(`Remove blog ${blog.title} by ${blog.author}?`))
    {
      const response = await blogService.deleteBlog(blog.id)
      if (response.status === 204)
      {
        setBlogs(blogs.filter(b => b.id !== blog.id))
      }
    }
  }

  const blogsForm = () => (
    <div>
      <h2>{user.name} logged in</h2>
      {/* {createBlogForm()} */}
      <Togglable buttonLabel='create new blog'>
        <CreateBlogForm handleCreateBlog={handleCreateBlog} />
      </Togglable>
      <button onClick={hangleLogout}>logout</button>
      <h2>blogs</h2>
      {blogs.sort((a, b) => b.likes - a.likes).map(blog =>
        <Blog key={blog.id} blog={blog} updatelikes={updatelikes} deleteBlog={deleteBlog}/>
      )}
    </div>
  )

  const updatelikes = async (blog) =>
  {
    console.log('update likes for', blog)
    const updatedBlog = { ...blog, likes: blog.likes + 1 }
    const response = await blogService.update(updatedBlog)
    if (response.status === 200)
    {
      setBlogs(blogs.map(b => b.id === blog.id ? response.data : b))
    }
  }


  const loginForm = () => (
    <form onSubmit={handleLogin}>
      <div>
        <label>
          username
          <input
            type="text"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
      </div>
      <button type="submit">login</button>
    </form>
  )

  return (
    <>
      <Notification message={notification} className={className} />
      {!user && loginForm()}
      {user && blogsForm()}
    </>

  )
}

export default App