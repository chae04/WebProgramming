console.log('-5의 절대값:', Math.abs(-5));
console.log('5.5 올림:', Math.ceil(5.5));
console.log('4.5 내림:', Math.floor(4.5));

let num = 5.46;
num = Math.round(num*10) / 10;  //  소수점 둘째자리에서 반올림
console.log('5.46 소수점 둘째자리에서 반올림:', num);

console.log('max:', Math.max(1,42,32,4));
console.log('min:', Math.min(1,42,32,4));
console.log('3의 3제곱:', Math.pow(3,4));
console.log('16의 제곱근:', Math.sqrt(16));

console.log('랜덤:', Math.ceil(Math.random() * 100));  // 1부터 100까지 중 랜덤