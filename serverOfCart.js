import express from 'express';
import cors from 'cors';
const PORT = 2000;

const app=express();
app.use(cors());
app.use(express.json());
let groceryItemList = [];
let purchasedItemList = [];
app.post('/api/add-grocery-item',(request,response) => {
    let item = request.body.itemToBeAdded;
    let capitalised = item[0].toUpperCase() + item.slice(1);
    groceryItemList.push(capitalised);
    response.json(groceryItemList);
})
app.post('/api/add-purchased-grocery-item',(request,reponse) => {
    purchasedItemList.push(request.body.purchedItemToBeAdded);
    reponse.json(purchasedItemList);
})
app.post('/api/delete-purchased-grocery-item',(request,response) => {
    purchasedItemList=purchasedItemList.filter(item => item !== request.body.deletePurchedItemToBeAdded);
    response.json(purchasedItemList);
})
app.post('/api/delete-zero-quantity-grocery-item',(request,response) => {
    groceryItemList=groceryItemList.filter(item => item !== request.body.zeroQuantityItemToBeDelete);
    reponse.json(groceryItemList);
})
app.listen(PORT,() => console.log(`server running on port ${PORT}`))