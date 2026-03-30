function isEven(number) {
    return number % 2 === 0;
}

let number = +prompt('Nhập vào 1 số nguyên bất kỳ');
alert(isEven(number));