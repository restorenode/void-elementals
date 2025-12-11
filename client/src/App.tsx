import { Login, UserInfo, TabNavigation } from './components'
import { SnackbarProvider } from 'notistack'
import './styles/App.scss'


const App = () => {
  return (
    <SnackbarProvider maxSnack={3}>
      <div className='App'>
        <header className='App__header'>
          <div className='App__header-spacer'></div>
          <Login />
        </header>
        <UserInfo />
        <TabNavigation />
      </div>
    </SnackbarProvider>
  )
}

export default App
