import axios from 'axios'
const baseUrl = '/api/blogs'
let token = null

const getAll = () =>
{
  const request = axios.get(baseUrl)
  return request.then(response => response.data)
}

const addBlog = async (blog) =>
{
  console.log('addBlog', blog)
  console.log('token', token)
  const response = await axios.post(baseUrl, blog, {
    headers: { Authorization: token }
  })
  return response
}

const login = async (credentials) =>
{
  const response = await axios.post('/api/login', credentials)
  return response.data
}

const setToken = newToken =>
{
  token = `Bearer ${newToken}`
}

export default { getAll, setToken, login, addBlog }