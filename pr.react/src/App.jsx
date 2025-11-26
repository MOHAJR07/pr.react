import './App.css';
// import Counter  from './Compo1.jsx';
// import ColorPicker from './Color.jsx';
// import Formulaire from './Form.jsx';
//  import TodoList from './TodoList.jsx'
// import MyTodo from './MyTodo.jsx'
import Nvbar from "./NAVBAR/Nav.jsx";
import Body from './Body/Body.jsx';
 import Main from './Main/Main.jsx';
 import Aside from './Aside/Aside.jsx';
 import Section from './Section/Section.jsx';
import Footer from './Footer/Footer.jsx';



function App() {
  return (
    <div className="App">
      {/* <Counter/> */}
      {/* <ColorPicker/> */}
      {/* <Formulaire/> */}
      {/* <TodoList/> */}
      {/* <MyTodo/> */}
      <Nvbar />
      <Body />
      <Main />
      <Aside />
      <Section />
      <Footer />

    </div>
  );
}

export default App;