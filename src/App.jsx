import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import Notification from './components/Notification'
import blogService from './services/blogs'

const App = () =>
{
  const [blogs, setBlogs] = useState([])
  const [notification, setNotification] = useState(null)
  const [className, setClassName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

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

  const handleCreateBlog = async (event) =>
  {
    event.preventDefault()
    console.log('create blog')
    setTitle('')
    setAuthor('')
    setUrl('')
    const blog = {
      title,
      author,
      url
    }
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

  const blogsForm = () => (
    <div>
      <h2>{user.name} logged in</h2>
      {createBlogForm()}
      <button onClick={hangleLogout}>logout</button>
      <h2>blogs</h2>
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
    </div>
  )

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

  const createBlogForm = () => (
    <div>
      <h2>create new</h2>
      <form onSubmit={handleCreateBlog}>
        <input type="text" value={title} onChange={({ target }) => setTitle(target.value)} placeholder='title' />
        <input type="text" value={author} onChange={({ target }) => setAuthor(target.value)} placeholder='author' />
        <input type="text" value={url} onChange={({ target }) => setUrl(target.value)} placeholder='url' />
        <button type="submit">create</button>
      </form>
    </div>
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