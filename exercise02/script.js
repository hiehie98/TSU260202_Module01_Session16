function minOfArray(arr) {
    let min = Infinity;
    if(!Array.isArray(arr)) {
        console.log('Dữ liệu không hợp lệ');
        return;
    }
    if(arr.length == 0){
        console.log('Mảng không có phần tử');
        return;
    }
    for(let i = 0; i < arr.length; i++) {
        if(min > arr[i]) {
            min = arr[i];
        }
    }
    return min;
};

const arr1 = [3, 5, 1, 8, -3, 7, 8];
let min1 = minOfArray(arr1);
console.log(`min của mảng 1 la ${min1}`);

const arr2 = [7, 12, 6, 9, 20, 56, 89];
let min2 = minOfArray(arr2);
console.log(`min của mảng 2 la ${min2}`);

const arr3 = [];
let min3 = minOfArray(arr3);
console.log(`min của mảng 3 la ${min3}`);

const arr4 = [0, 0, 0, 0, 0, 0, 0];
let min4 = minOfArray(arr4);
console.log(`min của mảng 4 la ${min4}`);