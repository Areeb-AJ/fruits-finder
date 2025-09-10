const fruits=["Mango", "Grapes", "Banana", "Apple", "Peach"]
const type=prompt("Enter: ")
const result=fruits.includes(type)
if(!result){
    console.log(`not present`)
}
else{
    console.log(`it is present`)
}