// const button = document.getElementById("myButton");
// button.addEventListener ("click",() => {
//     console.log("The Button has been clicked");
//     window.alert("you are welcome")
// })

// alert("welcome to my website")
// window.alert("welcome to my web")
// console.log("you are here")
// console.log('My name is Abdulramon')
// console.log(10, 20, 30)
// console.log(false)
// let name = "Abdulramon"
// name = "Fuad"
// let number = 25
// number = 3567
// console.log(number)
// console.log(name)

// const surname = "Jamal"
// surname = "Widad"
// console.log(surname)

// const year = 288;
// console.log(year)

// var country = "Nigeria"
// country = "Canada"
// console.log(country)

function checkAge (){
    let age = document.getElementById('numberInput').value; 
    let result = document.getElementById('label')

    if (age == ""){
        result.textContent = 'please input yor age'
    }

    else if (age == 0){
        result.textContent = 'sorry age cannot be 0'
    }
    else if (age <= 10){
        result.textContent = 'you are a child'
    }

    else if (age <= 20){
        result.textContent = 'you are a teenager'
    }

    else if(age <= 30){
        result.textContent = 'you are an adult'
    }

    else if ( age <= 50){
        result.textContent = 'Middle aged adult'
    }

    else if (age <= 70){
        result.textContent = 'Young old'
    }

    else(result.textContent = 'Very Old Adult')

}