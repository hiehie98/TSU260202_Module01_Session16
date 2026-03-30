function isPalindrome(str) {
    let arr = str.split('').reverse();
    let str2 = arr.join('');

    if(str != str2){
        return `${str} không phải là một chuỗi đối xứng`;
    } else {
        return `${str} là một chuỗi đối xứng`;
    }
}

let str = prompt('Mời nhập vào một chuỗi ký tự');
alert(isPalindrome(str));