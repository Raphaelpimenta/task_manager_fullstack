import { Layout } from "./Components/Layout/Layout";
import { AppContextProvider } from "./Context/context_api";

function App() {
  
  return (

    <AppContextProvider>
      <Layout />
    </AppContextProvider>

  )
}

export default App
