// let word: string = 'check the values';
// let value: number = 100;

// console.log(word);
// console.log(value);

let ary: [number,number,number] = [1,2,3];
let ary1: number[] = [1,2,3];

console.log(ary);

// let obj= {
//     name:'first',
//     age: 10
// }
// console.log(obj);
// console.log(obj.age);


let newFunction = function firstFunction(fname: string,lname: string){
    return (fname+lname)
}

console.log(newFunction("a","b"));

let namelessFunction = (one: number, two: number) =>{
    console.log(one+two)
}

namelessFunction(2,5);

enum Browser{
    Chrome='a',
    FireFox = 'b'
}

console.log(Browser.Chrome);