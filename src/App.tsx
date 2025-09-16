import './App.css'
import CartBtn from './components/addToCart'
import ContactCard from './components/contactCard'
import ToDoList from './components/ToDoList'

function App() {
  

  return (
    <>
      <CartBtn/>
      <ContactCard icon='🌞' name='nap' email='alma@barack.com'/>
      <ContactCard icon='🌙' name='hold' email='hold@barack.com'/>

      <ToDoList/>
    </>
  )
}

export default App
