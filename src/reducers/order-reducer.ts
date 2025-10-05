import { type MenuItem, type OrderItem } from "../types"

export type OrderActions = 
    { type: 'add-item', payload: { item: MenuItem } } |
    { type: 'remove-item', payload: { id: MenuItem['id'] } } | 
    { type: 'place-order' } |
    { type: 'add-tip', payload: { value: number } }

export type OrderState = {
    order: OrderItem[],
    tip: number
}

export const initialState: OrderState = {
    order: [],
    tip: 0
}

export const orderReducer = (
    state: OrderState = initialState,
    action: OrderActions
): OrderState => {
    if (action.type === 'add-item') {
        const itemExists = state.order.find(orderItem => orderItem.id === action.payload.item.id)
        
        let updatedOrder: OrderItem[]
        
        if (itemExists) {
            updatedOrder = state.order.map(item => 
                item.id === action.payload.item.id 
                    ? { ...item, quantity: item.quantity + 1 } 
                    : item
            )
        } else {
            const newItem = { ...action.payload.item, quantity: 1 }
            updatedOrder = [...state.order, newItem]
        }

        return {
            ...state,
            order: updatedOrder
        }
    }

    if (action.type === 'remove-item') {
        const newOrder = state.order.filter(it => it.id !== action.payload.id)
    
        return {
            ...state,
            order: newOrder
        }
    }

    if (action.type === 'place-order') {
        let ord : OrderItem[] = []
        let tip = 0
        return {
            ...state,
            order: ord,
            tip : tip
        }
    }

    if (action.type === 'add-tip') {
        const tip = action.payload.value
        return {
            ...state,
            tip
        }
    }

    return state
}