export const addItemApi = async(groceryItem) => {
    let result = [];
    await fetch('http://localhost:2000/api/add-grocery-item',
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
    .then((data) => {result=data})
    .catch(() => alert("There was a problem adding grocery Item..."))
    return result;
}