// 객체 선언
var product = {
    name: '7D 건조 망고',
    type: '당절임',
    ingredient: '망고, 설탕, 메타중아황산나트륨, 치자황색소',
    nation: '필리핀'
};

// 출력
for (var i in product) {
    console.log(`${i}:${product[i]}`);
}