import { useState } from 'react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { Navigate } from 'react-router-dom';
const modules = {
    toolbar: [
        [{ 'header': [1, 2, false] }], // Dropdown for H1, H2, or normal text
        ['bold', 'italic', 'underline', 'strike', 'blockquote'], // Inline styles
        [{ 'list': 'ordered' }, { 'list': 'bullet' }], // Lists
        ['link', 'image'], // Links and Image support
        ['clean'] // Remove formatting button
    ],
};
const formats = [
    'header',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'indent',
    'link', 'image'
];
export default function CreatePost() {
    const [title, setTitle] = useState('')
    const [summary, setSummary] = useState('')
    const [content, setContent] = useState('')
    const [files, setFiles] = useState('')
    const [redirect, setRedirect] = useState(false)
    async function createNewPost(ev) {
        const data = new FormData()
        data.set('title', title)
        data.set('summary', summary)
        data.set('content', content)
        data.set('file', files[0])
        ev.preventDefault()
        const response = await fetch('http://localhost:3000/post', {
            method: 'POST',
            body: data,
            credentials: 'include'
        })
        if (response.ok) {
            setRedirect(true)
        }
    }
    if (redirect) {
        return <Navigate to={'/'} />
    }
    return (
        <form onSubmit={createNewPost}>
            <input type="text" placeholder="Title"
                value={title}
                onChange={ev => setTitle(ev.target.value)} />
            <input type="text" placeholder="Summary"
                value={summary}
                onChange={ev => setSummary(ev.target.value)} />
            <input type="file"
                onChange={ev => setFiles(ev.target.files)} />
            <ReactQuill value={content}
                onChange={newValue => setContent(newValue)}
                modules={modules} formats={formats} />

            <button style={{ marginTop: '5px' }}>Create Post</button>
        </form>
    )
}