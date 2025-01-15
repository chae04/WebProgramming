const person = {};

person.name = {
    firstName: 'GilDong',
    lastName: 'Hong'
};

person.likes = ['apple', 'samsung'];

person.greet = function() {
    return 'hello';
}

person.eat = function(food) {
    console.log(`${this.name.firstName}이/가 ${food}을/를 먹습니다.`);
}

console.log(person.greet());
person.eat('밥');