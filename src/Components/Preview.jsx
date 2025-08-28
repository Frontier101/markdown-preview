import { Marked } from 'marked'
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'
import DOMPurify  from 'dompurify'

// add syntax highlight for text inside <pre> or <code>
const marked = new Marked(
    markedHighlight({
        langPrefix:'hljs language-',
        highlight(code){
            return hljs.highlight(code, {language: 'js'}).value;
        }
    })
);
// add the GitHub flavored markdown, and carriage returns
marked.setOptions({
    gfm: true,
    breaks: true,
});

const renderer = new marked.Renderer();
// add custom rendering
renderer.image = function(token){
    return `
        <div class="img-container w-100">
            <img src="${token.href}" alt="${token.raw}"/>
        </div>
    `
}
renderer.blockquote = function(token){
    return `<blockquote class="blockquote">${token.text}</blockquote>`;
}

marked.use({renderer})


const Preview = ({markdownText, id}) => {
    // to prevent harmful user inputs
    const html = DOMPurify.sanitize(marked.parse(markdownText));
    return (
        <div
            id={id}
            style={{
                height:'93%',
                overflow:'auto',
                backgroundColor: '#fff'
            }}
            className='pt-2 px-3'
            dangerouslySetInnerHTML={{__html:  html}}
        >
        </div>
    )
}

export default Preview;
