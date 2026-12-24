const age:number = 89;
console.log(age);

let user:string = 'abul john';
user = 'john kok';
console.log(user);


function showAge (age:number) {
    console.log(age);
}

showAge(77); 

const str:string = 'abul kuddus';
console.log(str);
const number:number = 88;
const booln:boolean = false;
const nll:null = null;
const undfind:undefined = undefined;
const bgInt:bigint = 5n;
const symbolUn:symbol = Symbol('userId:55');
const ann:any = 'hello world!';
function greet():void {
    console.log('function is calling):');
}

greet();
console.log(`${str} is good boy age:${number}. currently he is ${booln} and ${nll} with ${undfind} number has big:${bgInt}. finally have symble: ${symbolUn.toString()} and any: ${ann}`);


const skills:string [] = [
    'HTML', 'JAVASCRIPT', 'REACT', 'NEXT.JS', 'TYPESCRIPT'
];

console.log(skills);

const numbersall:number[] = [44, 5, 55, 66,];


const obj: {
    name:string,
    age: number,
    isActive: boolean
} = {
    name: 'john doe!',
    age: 45,
    isActive: true
};

console.log(obj);

interface User {
    name:string,
    email?:string
}

const userDt:User = {
    name:'zia uddin',
    email: 'zia@gmail.com'
}

interface Product {
    id: number,
    name: string,
    price:number,
    inStock: boolean
};

const products: Product [] = [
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

const availableProduct = products.filter((product)=> {
    return product.inStock;
});

console.log(availableProduct);


interface Person {
    name:string,
    age:number,
    email?:string
}

interface PersonData extends Person {
    address:string,
    skills:string[],
    phone:number
};

const personData:PersonData = {
    name: 'john doe!',
    age: 31,
    email: 'johndoe555@gmail.com',
    address: 'new york.usa',
    phone: 969669,
    skills: ['HTML', 'REACT', 'TYPESCRIPT', 'JAVASCRIPT', 'NEXT.JS', 'TAILWIND', 'CSS', 'SASS', 'GIT & GITHUB', 'DEVELOPMENT']

};

const {skills:userSkills} = personData;
console.log(userSkills);

type Id = string | number;

let userId:Id = 'userId001';
console.log(userId);
userId = 99;
console.log(userId);

type Direction = 'right' | 'left' | 'top' | 'bottom';
const drr:Direction = 'left';
console.log(drr);

type NumberDr = 66 | 56 | 78 | 55 | 99 | 102;
const number_dr:NumberDr = 56;
console.log(number_dr);

type OrderStatus = "pending"| "processing" | "shipped" | "delivered";

function updateOrder (status:OrderStatus) {
    console.log(status);
}

updateOrder('pending');


interface UserType {
    id: number,
    name: string,
    email?:string
}

async function getUser():Promise <UserType> {
    const res = await fetch('"https://jsonplaceholder.typicode.com/users/1"');

    if (!res.ok) {
        throw new Error('data fetching failed!')
    }


    const data:unknown = await res.json();

    if (
        typeof data === 'object' && data !== null && 
        'id' in data && typeof data.id === 'number' &&
        'name' in data && typeof data.name === 'string' && 
        'email' in data && typeof data.email === 'string'
    ) {
        return data as UserType;
    }

    throw new Error ('Invalid API response');
};


async function useUser() {
    try {
        const user = await getUser();

        console.log(user.name);
        console.log(user.email);
        
    } catch (error) {
        console.log(error);
        
    }
};

useUser();
