/* case1: 숫자 정렬 */
// const array1 = [1, 30, 4, 21, 100000];
// // a>b이면 양수 반환, a=b이면 0 반환, a<b이면 음수 반환 => 숫자 비교 후 오름차순 정렬
// array1.sort((a,b) => a-b);
// console.log(array1);
// // Expected output: Array [1, 100000, 21, 30, 4]

/* case2: 객체 정렬 */
const array1 = [
    {name:'a', height:180}, 
    {name:'b', height:185}, 
    {name:'c', height:176}
];

// height 기준으로 오름차순 정렬
array1.sort((a,b) => {
   return a.height - b.height;
});
console.log(array1);

// name 기준으로 오름차순 정렬
array1.sort((a,b) => {
    if(a.name > b.name) return 1;
    else if (a.name < b.name) return -1;
    else return 0;
})
console.log(array1);