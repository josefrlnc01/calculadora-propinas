import type { ConsumItem, OrderItem} from "../types";
import type { OrderActions } from "../reducers/order-reducer";
type ConsumItemProps = {
  order: OrderItem[],
  dispatch: React.ActionDispatch<[action: OrderActions]>
   
}

export default function ConsumItem({ order, dispatch}: ConsumItemProps) {


function getIndividualTotal(id: number) {
  const item = order.find(item => item.id === id);
  if (!item) return 0;
  return item.quantity * item.price;
}

  return (
    <div className="bg-white shadow-lg rounded-xl overflow-auto h-2/3 flex flex-col lg:w-full md:w-5/6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6">
        <h2 className="text-3xl font-bold text-white">Carrito</h2>
        <p className="text-blue-100 text-sm mt-1">{order.length} {order.length === 1 ? 'artículo' : 'artículos'}</p>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto ">
        {order.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-1/2 text-gray-500">
            <svg className="w-16 h-16 mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p className="text-lg">Tu carrito está vacío</p>
            <p className="text-sm mt-1">Añade artículos para comenzar</p>
          </div>
        ) : (
          <div className="space-y-3">
            {order.map(item => (
              <div key={item.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  <div className="flex items-center mt-1 text-sm text-gray-600">
                    <span className="font-medium text-blue-600">${item.price.toFixed(2)}</span>
                    <span className="mx-2 text-gray-300">•</span>
                    <span>{item.quantity} {item.quantity === 1 ? 'unidad' : 'unidades'}</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-gray-800">
                    ${getIndividualTotal(item.id).toFixed(2)}
                  </div>
                </div>
                <button 
                  onClick={() => dispatch({type: 'remove-item', payload : {id : item.id}})}
                  className="ml-4 p-2 rounded-full text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors duration-200"
                  aria-label="Eliminar artículo"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
     
    </div>
  )
}
