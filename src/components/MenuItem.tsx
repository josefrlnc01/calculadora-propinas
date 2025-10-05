import type { OrderActions } from '../reducers/order-reducer';
import type  { MenuItem} from '../types';

type MenuItemProps = {
    item: MenuItem,
    dispatch: React.ActionDispatch<[action: OrderActions]>
    
}

export default function MenuItem({item, dispatch} : MenuItemProps) {
  return (
    <>
    <button 
      onClick={() => dispatch({type: 'add-item', payload: {item}})} 
      className="w-full p-4 mb-3 flex items-center justify-between rounded-lg shadow-md 
      bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium
      hover:from-blue-500 hover:to-blue-600 transform hover:scale-105 transition-all duration-200
      focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75
      active:scale-95"
    >
      <span className="text-left">{item.name}</span>
      <span className="bg-white text-black bg-opacity-20 px-3 py-1 rounded-full text-sm font-semibold">
        ${item.price.toFixed(2)}
      </span>
    </button>

    </>
  )
}
