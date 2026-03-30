function sum(arr) {
    let result = arr.reduce(function(acc, cur){
        acc = acc + cur;
        return acc;
    })
    return result;
}

const arr1 = [1, 2, 3, 4, 5, 6];
console.log(`Tổng các phần từ trong mảng 1 là ${sum(arr1)}`);

const arr2 = [10, 20, 30, 40, 50];
console.log(`Tổng các phần từ trong mảng 2 là ${sum(arr2)}`);

const arr3 = [1, 3, 5, 7, 9];
console.log(`Tổng các phần từ trong mảng 3 là ${sum(arr3)}`);