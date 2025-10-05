import type { OrderItem } from "../types";
import { useMemo } from "react";
import { formatCurrency } from "../utils";
import type { OrderActions } from "../reducers/order-reducer";
type OrderTotalsProps = {
  order: OrderItem[],
  tip : number,
  dispatch: React.ActionDispatch<[action: OrderActions]>

}

export default function OrderTotals({ order, tip, dispatch }: OrderTotalsProps) {
  const subTotal = useMemo(() => order.reduce((acc, item) => acc + (item.price * item.quantity) , 0) ,[order])
  const finalTip = useMemo(() => subTotal * tip ,[tip,order])
  const totalAmount = useMemo(() => subTotal + finalTip  ,[tip,order])
  return (
    <div className='flex flex-col space-y-3 p-4 bg-white rounded-lg shadow w-full'>
      <h2 className='text-xl font-semibold'>Totales</h2>
      <p className='text-lg'>
        Subtotal a pagar: {''}
        <span className='font-bold ml-2'>{formatCurrency(subTotal)}</span>
      </p>
      <p>Propina: {''} 
        <span> {finalTip}</span>
      </p>
      <p>Total: {''}
       <span className='font-bold ml-2'>{formatCurrency(totalAmount)}</span>
      </p>
      <button disabled={totalAmount === 0} className="w-1/2 p-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white self-center hover:cursor-pointer  disabled:opacity-30 disabled:hover:cursor-auto"  onClick={() => dispatch({type:'place-order'})}>Guardar</button>
    </div>
  );
}
