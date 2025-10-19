const lists = document.querySelector("#lists");

function addNewItem() {
const NewItem = document.createElement("li")
NewItem.textContent= "New Item";
lists.appendChild(NewItem)
}

function RemoveNewItem(){
    if (lists.lastChild){
        lists.removeChild(lists.lastChild);
    }
    else{
        alert("its finished plz")
    }
}
