import { useEffect, useState } from "react";
import { addItemApi } from "./api";
const Cart = () => {
    const [total,setTotal] = useState(0)
    const [purchased,setPurchased] = useState(0)
    const [pending,setPending] = useState(0)
    const [currentPage, setCurrentPage] = useState('all');
    const [groceryItem, setGroceryItem] = useState("")
    const [groceryItemList, setGroceryItemList] = useState([])
    const [quantity, setQuantity] = useState(1)
    const [toggle, setToggle] = useState(1);
    const [purchasedList, setPurchasedList] = useState([])
    const onAddItemClick = () => {
        // let l = await addItemApi(groceryItem);
        // setGroceryItemList(l);
        fetch('http://localhost:2000/api/add-grocery-item',
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({
                    'itemToBeAdded':groceryItem
                })
            }
        )
        .then((response) => response.json())
        .then((data) => setGroceryItemList(data))
        .catch(() => alert("There was a problem adding grocery Item..."))
        setGroceryItem("");
        setTotal(prev=>prev+1);
    }
    const onClickPurchasedButton = (u) => {
        if(toggle%2 !== 0)//yes purchasing! Adding purchased item
        {
            fetch('http://localhost:2000/api/add-purchased-grocery-item',
                {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify({
                        'purchedItemToBeAdded':u
                    })
                }
            )
            .then((response) => response.json())
            .then((data) => setPurchasedList(data))
            .catch(() => alert("There was a problem adding purchased Item..."))
            setPurchased(prev=>prev+1);
        }
        else
        {
            fetch('http://localhost:2000/api/delete-purchased-grocery-item',
                {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify({
                        'deletePurchedItemToBeAdded':u
                    })
                }
            )
            .then((response) => response.json())
            .then((data) => setPurchasedList(data))
            .catch(() => alert("There was a problem adding purchased Item..."))
            setPurchased(prev=>prev-1);
        }
        setToggle(prev => prev+1);
    }
    const onMinusQuantity = (u) =>{
        setQuantity(prev=>prev-1);
        if(quantity===0){
            fetch('http://localhost:2000/api/delete-zero-quantity-grocery-item',
                {
                    method:'POST',
                    headers:{
                        'Content-Type':'application/json'
                    },
                    body:JSON.stringify({
                        'zeroQuantityItemToBeDelete':u
                    })
                }
            )
            .then((response) => response.json())
            .then((data) => setGroceryItemList(data))
            .catch(() => alert("There was a problem minimising the quantity of the item..."))
        }
    }
    return(
        <>
            <h3>🛒 Total Items: {total}</h3>
            <h3>✅ Purchased:{purchased}</h3>
            <h3>⏳ Pending:{pending}</h3>
            {pending > purchased?(<h3>Try to buy more items today! 🛍</h3>):""}
            <button onClick={()=>setCurrentPage('all')}>SHOW All</button>
            <button onClick={()=>setCurrentPage('purchased')}>PURCHASED</button>
            <button onClick={()=>setCurrentPage('pending')}>PENDING</button>
            <br />
            <br />
            <h3>ENTER THE GROCERIES U NEED</h3>
            <input 
                type="string"
                value={groceryItem}
                onInput={(obj) => setGroceryItem(obj.target.value)}
            />
            <button onClick={onAddItemClick}>ADD ITEM</button>
            {currentPage === 'all'?
                <ol>
                {groceryItemList.map((u) => 
                <>
                    <li>{u}</li>
                    <button onClick={() => onMinusQuantity(u)}>➖</button>
                    <h3>{quantity}</h3>
                    <button onClick={() => setQuantity(prev=>prev+1)}>➕</button>
                    <button onClick={() => onClickPurchasedButton(u)} style={{color:`${toggle%2!==0?"green":"red"}`}}>PURCHASE</button>
                </>
                )}
            </ol> : ""}
            {/* {currentPage === 'purchased'? 
            <ol>
                {purchasedList.map((u) =>
                    <li>{u}</li>
                )}
            </ol> : ""} */}
        </>
    )
}
export default Cart
//add all API calls in seperate file called api.jsx nd call from main
//TODO: Revise what is the difference between function reference and function call
