const words = ['spray', 'elite', 'exuberant', 'destruction', 'present'];

// result 공간에 담고 싶은게
// => world 배열의 요소들 중에 문자열 길이가 7 이상인 요소만 따로 filter
const callback = function(num) {
    return num.length > 6;
}


// callback
// => 매개변수로 받은 문자열의 길이가 7 이상이면 true, 아니면 false를 반환함
const result = words.filter(callback);

console.log(result);
// Expected output: Array ["exuberant", "destruction", "present"]
