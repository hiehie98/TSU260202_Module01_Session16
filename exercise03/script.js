function sum(a,b){
    let result = a + b;
    return result;
}

let a = +prompt("Nhập vào số a");
let b = +prompt("Nhập vào số b");

let sumAB = sum(a,b);
alert(`Tổng ${a} + ${b} = ${sumAB}`);
