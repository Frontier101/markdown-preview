import { useEffect, useState } from 'react'
import './App.css'
import Editor from './Components/Editor'
import Preview from './Components/Preview'
import Resize from './Components/Resize'
import Container from './Components/Container';
import '/node_modules/bootstrap/dist/js/bootstrap.bundle.min.js'

// get current viewport width and height
function getVw(){
  return  window.innerWidth ||
    document.documentElement.clientWidth;
}
function getVh(){
  return  window.innerHeight ||
    document.documentElement.clientHeight;
}

function App() {
  // useStates
  const [markdownText, setMarkdownText] = useState('');
  const [width, setWidth] = useState(50);
  const [isResPDown, setIsResPDown] = useState(false);
  const [isEdPDown, setIsEdPDown] = useState(false);
  const [isMoved, setIsMoved] = useState(false);
  const [position, setPosition] = useState({top:'', left:''})

  // event handlers
  // when dragging around the editor
  function handleDrag(e){
    const top = (e.clientY - 20) / getVh();
    const left = (e.clientX - 80) / getVw()
    setPosition(state => ({
      ...state,
      top: top * 100,
      left: left * 100
    }))
    setIsEdPDown(false);
  }
  // control the position of the Resize component
  function handleWidth(e){
    setWidth(
      ((e.clientX / getVw()) * 100) + .8
    );
    setIsResPDown(false);
  }
  // to maximize the editor component
  function handleMaximize(){
    setIsMoved(false);
  }
  // dynamic width resizing while the pointer is down
  function handlePointer(e){
    const top = (e.clientY - 20) / getVh();
    const left = (e.clientX - 80) / getVw();
    if(isResPDown){
      setWidth(((e.clientX / getVw()) * 100) + .8);
    }
    if(isEdPDown && e.clientY > 50){
      setIsMoved(true)
      setPosition(state => ({
        ...state,
        top: top * 100,
        left: left * 100
      }))
    }
  }

  // useEffects
  // fetch the default markdown
  useEffect(()=>{
    fetch(`${import.meta.env.BASE_URL}docs/defaultMD.md`)
      .then(res => res.text())
      .then(text => setMarkdownText(text));
  }, []);
  // disable user-select when dragging and element
  useEffect(()=>{
    if(isEdPDown || isResPDown){
      document.body.classList.add('disable-user-select')
    }
    return ()=>{
      document.body.classList.remove('disable-user-select')
    }
  },[isEdPDown, isResPDown])


  return(
    <div>
      {/* Heading */}
      <h1 
        className='text-center mb-4 text-decoration-none'
      >
        Markdown Previewer
      </h1>

      <div 
        style={{border: '1px solid #000'}}
        className='d-flex' 
        onPointerMove={handlePointer} 
      >
        {/* Editor container */}
        <Container 
          info='drag to minimize'
          title="Editor" 
          color="bg-warning" 
          cursor={isEdPDown ? 'grabbing': "grab"}
          width={width - 5}
          onPointerUp={handleDrag}
          isMoved={isMoved}
          left={position.left}
          top = {position.top}
          maximize={handleMaximize}
          onPointerDown={
            ()=>{
              setIsEdPDown(true);
            }
          }
        >
          <Editor 
            id="editor"
            defaultText={markdownText} 
            onChange={
              e =>{
                setMarkdownText(e.target.value)
              }
            }
          />
        </Container>

        {/* Resize bar */}
        <Resize 
          position={width - .8} 
          onPointerDown = {
            ()=>{
              setIsResPDown(true)
            }
          }
          onPointerUp={handleWidth}
          isMoved={isMoved}
        />

        {/* Preview container */}
        <Container 
          title="Preview" 
          color="bg-info" 
          width={isMoved ? 95 : 95 - width}
        >
          <Preview 
            id="preview"
            markdownText={markdownText}
          />
        </Container>
      </div>
    </div>
  )
}

export default App
