import MenuItem from "./components/MenuItem"
import { menuItems } from "./data/db"
import OrderTotals from "./components/OrderTotals"
import ConsumItem from "./components/ConsumItem"
import TipPercentageForm from "./components/TipPercentageForm"
import { useReducer } from "react"
import { initialState, orderReducer} from "./reducers/order-reducer"


function App() {
  
  const [state, dispatch] = useReducer(orderReducer, initialState)
  return (
    <>
      <header className="bg-gray-700 py-4 flex flex-col justify-center items-center">
        <h1 className="text-white text-2xl">Calculadora de consumos y propinas </h1>
      </header>
      <main className="max-w-7xl   m-auto lg:grid  grid-cols-2 py-20 sm:flex flex-col">
      <aside className="p-5">
      <h2 className="font-bold text-4xl mb-3 text-black" >Menú</h2>
      <div className="space-y-1">
       {menuItems.map(item =>(
        <MenuItem
        key={item.id}
        item={item}
        dispatch={dispatch}
        />
        
      ) )}
      </div>
     
      </aside>
        
      <aside>
      <ConsumItem
      dispatch={dispatch}
      order={state.order}
      />
      <TipPercentageForm
      dispatch={dispatch}
      tip={state.tip}/>

      
        <OrderTotals
        order={state.order}
        tip={state.tip}
      dispatch={dispatch}
        />
      </aside>
      
      </main>
    </>
  )
}

export default App
