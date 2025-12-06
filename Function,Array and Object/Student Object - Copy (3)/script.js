
function Person(name, age){
    this.name = name;
    this.age = age;

    this.PersonHello = function(){
        console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
    }
}

let person1 = new Person("Tejas", 21);
person1.PersonHello(); 
