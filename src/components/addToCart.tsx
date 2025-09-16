import { useState } from "react"


function CartBtn(){
    const [amount, setamount] = useState(0)

    const plus = () => {setamount(prev => prev + 1)}

    const minus = () => {setamount(prev => prev - 1)}

    return (
        <>
        {amount === 0 ? <button onClick={plus}>Add to cart</button> : 
        <div>
            <button onClick={minus}>-</button>
            {amount}
            <button onClick={plus}>+</button>
        </div>

        }
        </>
        
    )
}

export default CartBtn