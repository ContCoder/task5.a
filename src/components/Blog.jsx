import { useState } from 'react'

const Blog = ({ blog, updatelikes, deleteBlog }) => {
  const [detail, setDetail] = useState(false)

  const toggleDetail = () => {
    setDetail(!detail)
  }

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  return (
    <div style={blogStyle}>
      {blog.title} {blog.author} <button onClick={toggleDetail}>
        {detail ? 'hide' : 'show'}
      </button>
      <div style={{ display: detail ? '' : 'none' }}>
        <div>{blog.url}</div>
        <div>{blog.likes} likes <button onClick={() => {updatelikes(blog)}}>like</button></div>
        <div>{blog.user.name}</div>
        <div><button onClick={() => {deleteBlog(blog)}}>remove</button></div>
      </div>
    </div>
  )}

export default Blog