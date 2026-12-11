console.log('hello world!');

var ninthyNine = 99 ;
console.log(ninthyNine);
ninthyNine = 89;
console.log(ninthyNine);
var ninthyNine = 199; // reassigned.
console.log(ninthyNine); 

let sixtyNine = 69;
console.log(sixtyNine);
sixtyNine = 88;
console.log(sixtyNine);

const px = 50;
console.log(px);

console.log(5+5);
console.log(66-55);

const isUser = 'bob';
const user = isUser && 'guest';
console.log(user);
const userOr = isUser || 'pop';
console.log(userOr);
const userNot = !isUser;
console.log(userNot);

console.log(66 === '55'); 
console.log(55 >= 66);
console.log(90 <= 80);

const hasData = false;
const ternaryOp = hasData ? 'data is available' : 'no data available!';
console.log(ternaryOp);

const isPro = 'l';
const nullish = isPro?? 'no profile'; // nullish 
console.log(nullish);


const age = 99;
if (age >= 18) {
    console.log('adult!');
} else {
    console.log('child!');
};

const day = 'saturday';
switch (day) {
    case 'monday':
        console.log('start');
        break;
    case 'saturday':
        console.log('end');
        break;
    case 'friday':
        console.log('weekend');
        break;
    default: 
        console.log('normal day!');
};


let lol = 1;
while(lol <= 100) {
    console.log(lol);
    lol++;
};

for (let i = 0; i <=20; i++) {
    console.log(i);
};

const nums = [10,22,33, 2, 44, 56, 12, 30];
for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        console.log(nums[i]);
    };
};

const fruits = ['apple', 'banana', 'mango'];
for (const fruit of fruits) {
    console.log(fruit);
};

const global = 'global'; // global scope.

function funcScope () {
    const func = 'func scope'; // under func):

    if (true) {
        const block = 'block scope' // under {}.
        console.log(block);
        
    }
};
funcScope();


const arr = [30, 40, 50, 55, 77, 87, 98];
console.log(arr.push(40));
console.log(arr);
arr.pop();
console.log(arr);
arr.unshift(99);
console.log(arr);
arr.shift();
console.log(arr);
arr.map((i)=> (
    console.log(i)
));
const filter = arr.filter(i => i > 20);
console.log(filter);
const find = arr.find(i => i === 30);
console.log(find);
const findIndx = arr.findIndex(i => i === 55);
console.log(findIndx);
const reduce = arr.reduce((acc, result)=> {
    return acc + result;
}, 0);
console.log(reduce);
const sort = arr.sort((a, b)=> a -b);
console.log(sort);

const arrNew = [55, 66, 56, 77, 89];
const [first,second, third, fourth, fifth] = arrNew;
const [lll, ...othersNums] = arrNew; // array distructring.
console.log(othersNums);
console.log(lll);
console.log(second);
const copyValue = [...arrNew, ...othersNums]; // array spread.
console.log(copyValue);


const objectArr = {
    id: crypto.randomUUID(),
    name: 'Josep Donald',
    email: 'josefdonald09@gmail.com',
    role: null,
    address: {
        street: '23/24 ecoservEN tower pallabi road pallabi mirpur-12',
        city: 'Dhaka',
        post_code: '1216',
        country: 'Bangladesh'
    },
    phone: '01319467889',
    links: {
        fb: 'https://www.facebook.com',
        linkdIn: 'https://www.linkedin.com/',
        portfolio: 'https://zia-uddin-portfolio.vercel.app/'
    }
};

const {id, name, ...othersData} = objectArr;
console.log(name);
console.log(othersData);
const opChain = objectArr.address.post_code.ll?.lllll;
console.log(opChain); 