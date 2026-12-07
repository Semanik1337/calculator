let one = document.getElementById('one')
let two = document.getElementById('two')
let plus = document.getElementById('plus')
let equals = document.getElementById('equals')
let result = document.getElementById('result')
let first = 0 
let action = ''
let second = 0

one.addEventListener('click',()=>{
    if (action){
        second = Number(one.innerHTML)
    } else{
first = Number(one.innerHTML)
    }
    console.dir(one)      // если dir, то нужно написать переменную, а не " xchchc"
})

two.addEventListener('click',()=>{
    if (action){
        second = Number(two.innerHTML)
    } else{
first = Number(two.innerHTML)
    }
    console.log("two")

})
plus.addEventListener('click', ()=>{
    action = plus.innerHTML
    console.log("plus")
})

equals.addEventListener('click', ()=>{
    if(action == "+"){
       result.innerHTML = first + second
    }
    first,second = 0
    action = ''
console.log("equals")
})
