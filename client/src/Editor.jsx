import ReactQuill from "react-quill-new";
export default function Editor({value,onChange}) {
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
    return (
        <ReactQuill value={value}
            theme={'snow'}
            onChange={onChange}
            modules={modules} formats={formats} />
    )
}