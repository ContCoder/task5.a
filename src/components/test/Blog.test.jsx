import {render, screen} from '@testing-library/react'
import Blog from '../Blog'
import BlogForm from '../BlogsForm'
import { test } from 'vitest'
import userEvent from '@testing-library/user-event'

test('render title & author', () => {
    const updatelikes = vi.fn()
    const deleteBlog = vi.fn()
    const blog = {
        title: 'Test Blog',
        author: 'Test Author',
        url: 'http://testurl.com',
        likes: 5,
        user: { name: 'Test User' }
    }

    render(<Blog blog={blog} updateLikes={updatelikes} deleteBlog={deleteBlog} />)

    const element = screen.getByText('Test Blog Test Author')
    
    expect(element).toBeDefined()
    expect(screen.getByText('http://testurl.com')).not.toBeVisible()
    expect(screen.getByText('5 likes', { exact: false })).not.toBeVisible()
})

test('show url and likes when view button is clicked', async () => {
    const updatelikes = vi.fn()
    const deleteBlog = vi.fn()
    const blog = {
        title: 'Test Blog',
        author: 'Test Author',
        url: 'http://testurl.com',
        likes: 5,
        user: { name: 'Test User' }
    }
    render(<Blog blog={blog} updateLikes={updatelikes} deleteBlog={deleteBlog} />)

    const user = userEvent.setup()
    const button = screen.getByText('show')
    await user.click(button)

    expect(screen.getByText('http://testurl.com')).toBeVisible()
    expect(screen.getByText('5 likes', { exact: false })).toBeVisible()
})

test('show url and likes when view button is clicked', async () => {
    const updatelikes = vi.fn()
    const deleteBlog = vi.fn()
    const blog = {
        title: 'Test Blog',
        author: 'Test Author',
        url: 'http://testurl.com',
        likes: 5,
        user: { name: 'Test User' }
    }
    render(<Blog blog={blog} updatelikes={updatelikes} deleteBlog={deleteBlog} />)

    const user = userEvent.setup()
    const button = screen.getByText('show')
    await user.click(button)

    expect(screen.getByText('http://testurl.com')).toBeVisible()
    expect(screen.getByText('5 likes', { exact: false })).toBeVisible()

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)
    expect(updatelikes.mock.calls).toHaveLength(2)

})

test('create blog', async () => {
    const createBlog = vi.fn()
    render(<BlogForm handleCreateBlog={createBlog} />)

    const user = userEvent.setup()
    const titleInput = screen.getByPlaceholderText('title')
    const authorInput = screen.getByPlaceholderText('author')
    const urlInput = screen.getByPlaceholderText('url')
    const createButton = screen.getByText('create')

    await user.type(titleInput, 'New Blog Title')
    await user.type(authorInput, 'New Blog Author')
    await user.type(urlInput, 'http://newblogurl.com')
    await user.click(createButton)

    expect(createBlog.mock.calls).toHaveLength(1)
    expect(createBlog.mock.calls[0][0]).toEqual({  // primer argumento de la primera llamada
        title: 'New Blog Title',
        author: 'New Blog Author',
        url: 'http://newblogurl.com'
    })
})