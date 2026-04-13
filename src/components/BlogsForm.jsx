import { useState } from 'react'

const CreateBlogForm = ({ handleCreateBlog }) => {
    
    const [title, setTitle] = useState('')
    const [author, setAuthor] = useState('')
    const [url, setUrl] = useState('')

    const addBlog = async (event) => {
       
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
        handleCreateBlog(blog)
    }

    return (
    <div>
      <h2>create new</h2>
      <form onSubmit={addBlog}>
        <input type="text" value={title} onChange={({ target }) => setTitle(target.value)} placeholder='title' />
        <input type="text" value={author} onChange={({ target }) => setAuthor(target.value)} placeholder='author' />
        <input type="text" value={url} onChange={({ target }) => setUrl(target.value)} placeholder='url' />
        <button type="submit">create</button>
      </form>
    </div>
  )}

  export default CreateBlogForm