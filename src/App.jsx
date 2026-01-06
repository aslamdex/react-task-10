import Counter from './Components/Counter'
import ShowText from './Components/ShowText'
import Like from './Components/Like'
import Input from './Components/Input'
import ThemeToggle from './Components/ThemeToggle'
import UserCard from './Components/UserCard'
import ProductQuantity from './Components/Product'
// import Login from './Components/Login'

function App() {

  // usercard...................
  const usercard = [{ id: 1, name: 'Sanju samson', Email: 'sanju@gmail.com', Role: 'Data analytics' },
  { id: 2, name: 'Aslam Hossain', Email: 'aslam@gmail.com', Role: 'Web Developer' },
  { id: 3, name: 'vivek katappa', Email: 'vivek@gmail.com', Role: 'Salesforce' },
  { id: 4, name: 'swaraj singh', Email: 'swaraj@gmail.com', Role: 'Block Chain' },
  { id: 4, name: 'manoj singh', Email: 'manoj@gmail.com', Role: 'Data science' },
  { id: 4, name: 'shaikh khan', Email: 'shaikh@gmail.com', Role: 'support' },
  { id: 4, name: 'sarkar dash', Email: 'sarkar@gmail.com', Role: 'Block Chain' },
  { id: 4, name: 'common man', Email: 'common@gmail.com', Role: 'Block Chain' },

  ]

  return (
    <>

      <Counter />
      <ShowText />
      <Like />
      <Input />
      <ThemeToggle />
      <UserCard user={usercard} />
      <ProductQuantity />
      {/* <Login /> */}


    </>
  )
}

export default App