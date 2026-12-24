const age = 89;
console.log(age);
let user = 'abul john';
user = 'john kok';
console.log(user);
function showAge(age) {
    console.log(age);
}
showAge(77);
const str = 'abul kuddus';
console.log(str);
const number = 88;
const booln = false;
const nll = null;
const undfind = undefined;
const bgInt = 5n;
const symbolUn = Symbol('userId:55');
const ann = 'hello world!';
function greet() {
    console.log('function is calling):');
}
greet();
console.log(`${str} is good boy age:${number}. currently he is ${booln} and ${nll} with ${undfind} number has big:${bgInt}. finally have symble: ${symbolUn.toString()} and any: ${ann}`);
const skills = [
    'HTML', 'JAVASCRIPT', 'REACT', 'NEXT.JS', 'TYPESCRIPT'
];
console.log(skills);
const numbersall = [44, 5, 55, 66,];
const obj = {
    name: 'john doe!',
    age: 45,
    isActive: true
};
console.log(obj);
const userDt = {
    name: 'zia uddin',
    email: 'zia@gmail.com'
};
;
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 75000,
        inStock: true
    },
    {
        id: 2,
        name: "Mouse",
        price: 800,
        inStock: false
    }
];
console.log(products);
const availableProduct = products.filter((product) => {
    return product.inStock;
});
console.log(availableProduct);
;
const personData = {
    name: 'john doe!',
    age: 31,
    email: 'johndoe555@gmail.com',
    address: 'new york.usa',
    phone: 969669,
    skills: ['HTML', 'REACT', 'TYPESCRIPT', 'JAVASCRIPT', 'NEXT.JS', 'TAILWIND', 'CSS', 'SASS', 'GIT & GITHUB', 'DEVELOPMENT']
};
const { skills: userSkills } = personData;
console.log(userSkills);
let userId = 'userId001';
console.log(userId);
userId = 99;
console.log(userId);
const drr = 'left';
console.log(drr);
const number_dr = 56;
console.log(number_dr);
function updateOrder(status) {
    console.log(status);
}
updateOrder('pending');
async function getUser() {
    const res = await fetch('"https://jsonplaceholder.typicode.com/users/1"');
    if (!res.ok) {
        throw new Error('data fetching failed!');
    }
    const data = await res.json();
    if (typeof data === 'object' && data !== null &&
        'id' in data && typeof data.id === 'number' &&
        'name' in data && typeof data.name === 'string' &&
        'email' in data && typeof data.email === 'string') {
        return data;
    }
    throw new Error('Invalid API response');
}
;
async function useUser() {
    try {
        const user = await getUser();
        console.log(user.name);
        console.log(user.email);
    }
    catch (error) {
        console.log(error);
    }
}
;
useUser();
export {};
