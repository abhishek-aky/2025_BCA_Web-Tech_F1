// let num = 8;
// let fact = 1;
// for(let i = 1;i<=num;i++){
//     fact = fact * i;
//     console.log(fact);
// }
// console.log(fact);


// let p = 45;
// let q = '45';
// console.log(p == q);
// console.log(p === q);


// let num = 7;
// let fact = 1;
// let i = 1
// while(i<=num){
//     fact = fact * i;
//     i++; 
// }
// console.log(fact);
// ------------------------------------------------------------------------------------------------
            // do-while
// let num = 10;
// let i = 15;

// do{
//     console.log('Hello World!');
//     i++;
// }
// while(i<=num);

// ------------------------------------------------------------------------------------------------------------

// let day = 3;
// switch(day){
//     case 1:
//         console.log('Monday');
//         break;
//     case 2:
//         console.log('Tuesday');
//         break;
//     case 3:
//         console.log('Wednesday');
//         break;
//     case 4:
//         console.log('Thursday');
//         break;
//     case 5:
//         console.log('Friday');
//         break;
//     default:
//         console.log("Weekend");
// }


// let si = prompt('Enter size of array');
// let arr = [si];
// for(let i =0;i<=si;i++){
//     arr[i] = prompt('Enter ' + i +'th element: ')
// }

// for(let i = 0;i<=si;i++){
//     console.log(arr[i]+" ");
// }

// ---------------------------------------------------------------------------------------------

    //Non-Parameterized Function
// function sum(){
//     let num1 = 45;
//     let num2 = 20;
//     console.log(num1 + num2);
// }

// sum();



//Parammeterized Functions
// function sum(n1, n2,n3 = 45){
//     let num1 = n1;
//     let num2 = n2;
//     let num3 = n3;
//     console.log(num1 + num2 + num3);
// }

// sum(10,45,60);


// function sum(n1, n2,n3 = 45){
//     let num1 = n1;
//     let num2 = n2;
//     let num3 = n3;
//     return num1 + num2 + num3;
// }

// console.log(sum(10,45,60));



function intro(firstName, lastName){
    return firstName + lastName;
}
console.log(intro('Abhishek', 'Kumar'));