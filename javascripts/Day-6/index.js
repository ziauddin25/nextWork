import {calculate, calculateDiscount,calculateTax} from './calculate.js';
import { debounce, throttle } from './utils.js';
const st = /hello/;
st.test('hello josef!');
console.log(st.test('Hello jose!'));

const ltr = /[abc]/;
console.log(ltr.test('josef absar'));
console.log(ltr.test('abrar alfred!'));
const lwLtr = /[a-z]/;
console.log(lwLtr.test('donald pithu!'));
const word = /\w/;
console.log(word.test('lol'));
const wordd = /\W/;
console.log(wordd.test('popo@')); // here has @.
const digit = /\d/;
console.log(digit.test(9890));
const nonDigit = /\D/;
console.log(nonDigit.test(90 < 200)); // here has <. so, this is true.
const whitespace = /\s/;
console.log(whitespace.test('john doe'));
const non_whitespace = /\S/;
console.log(non_whitespace.test('john'));
const global = /h.t/; // . is a global shorthand class. here execute all digit and word without new line.
console.log(global.test('hot!'));
console.log(global.test('ht'));

// quantifiers: * is 0 or up numbers. 
// + is 1 or up 1 numbers
// ? is 0 or 1. 
// {n} correct n numbers.
// {n,} n or up of n.
// {n,m} n to m. 

const num0 = /a*/;
console.log(num0.test(''));
const num1 = /a+/;
console.log(num1.test(''));
console.log(/a?b/.test('abc'));
console.log(/x{3}/.test('xxxppp')); // true.
console.log(/x{3,8}/.test('xxxxxxxx')); // true.


// Anchors — Position: first has ^ and last $. then execute true. 

console.log(/^hello/.test('lol world!')); // false, here not first hello.
console.log(/world$/.test('lol world')); // true, here has last world.

// Groups — ( ): group adde more characters.

const date = '2026-09-30'.match(/(\d{4})-(\d{2})-(\d{2})/);
console.log(date[0]);
console.log(date[1]);
console.log(date[2]);
console.log(date[3]);

//named groups: 

const tdDate = '2026-09-30'.match(/(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/);
console.log(tdDate);
console.log(tdDate.groups.month);


//  Methods — test(), match(), replace()
// test() is check true or false and finally execute boolean data. 
// match() is find the charecters. and execute matching data. 
// replace() is replace of charecters.
console.log('hello world!'.match(/o/d));
const repName = 'hello josef!';
console.log(repName.replace('josef!', 'john doe!'));


// practice: email Validation
const emailCheck = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/*
^              → start
[^\s@]+        → without space and @. others digit or word.
@              → literal @
[^\s@]+        → domain name
\.             → literal dot
[^\s@]+        → TLD.  here have any top level domain uses. like .bd, .net, .com, .org .....
$              → end.
*/
console.log(emailCheck.test('ziauddin009@gmail.com')); // true
console.log(emailCheck.test('ziauddin009@gmail.cm')); // true
console.log(emailCheck.test('ziauddin 009@gmail.com')); // false. here uses space. 
console.log(emailCheck.test('ziauddin009@gmail')); // false. not . here
console.log(emailCheck.test('ziauddin009@gmail.org')); // true

// phone number Validation
const numberCheck = /^01[3-9]\d{8}$/;
/* 
^       → start.
01      → 01 start number.
[3-9]   → 3-9.
\d{8}   → next any 8 digit.
$       → end
total: 11 digit. 
*/
console.log(numberCheck.test('01300896979')); // true
console.log(numberCheck.test('01200896979')); // false. here uses 01 after 2, it's not valid.


// Username Validation: /^[a-zA-Z][a-zA-Z0-9_-]{2,19}$/ . 

const usernameCheck = /^[a-zA-Z][a-zA-Z0-9_-]{2,19}$/;
console.log(usernameCheck.test('lo09')); // true.
console.log(usernameCheck.test('lo')); // false. maximum 3 chr.
console.log(usernameCheck.test('lo@09')); // false. here has @, it's not valid.

// Password Validation:  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.

// 8 char, 1 uppercase, 1 lowercase, 1 digit. Positive Lookahead- it's a condition.
// here ?=. it's a Positive Lookahead. 

/* 
(?=.*[a-z])  → lowercase.
(?=.*[A-Z])  → uppercase.
(?=.*\d)     → digit.
.{8,}        → minimum 8 digit.
*/

const passwordValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(passwordValid.test('abidlowLove001@'));
console.log(passwordValid.test('abidlowove001@')); // flase. here hasn't any uppercase. 
console.log(passwordValid.test('Li9jk9@')); // false. here hasn't any lowercase.min-8 digit):


// export value func:

const validitions = {
    email: (value) => {
        const logic = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return logic.test(value || 'email isn"t valid');
    },

    password: (value) => {
        const logic = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        return logic.test(value || 'added valid password(one lower case, one upper case, one number and minimum 8 characters).')
    },

    phoneNumber: (value) => {
        const logic = /^01[3-9]\d{8}$/;

        return logic.test(value || 'gives a phone number.');
    },

    userName: (value) => {
        const logic = /^[a-zA-Z][a-zA-Z0-9_-]{2,19}$/;

        return logic.test(value || 'gives a valid user name!')
    }

};

const results = [validitions.email('ziaud098@gmail.com'),
    validitions.password('kkkkkk90'),
];


if (results === true) {
    console.log('valid):');
} else {
    console.log('no valid!');
    
}


// last attempt:

console.log(calculate(55, 68));
console.log(calculateDiscount(600, 15));
console.log(calculateTax(800, 2));

const frontend = ['HTML', 'CSS', 'JAVASCRIPT', 'REACT', 'NEXT.JS', 'TAILWINDCSS'];
const backend = ['PYTHON', 'NODE.JS', 'EXPRESS', 'RUST', 'JAVA', 'LARAVAL', 'GO', 'MYSQL'];
const skills = [...frontend, ...backend];
console.log(skills);


function calculateTotal (...numbers) {
    return numbers.reduce((total, number)=> {
        return total + number;
    },0)
}

const cal = calculateTotal(30, 50, 60, 77, 88, 90);
console.log(cal);


function totalPrice (...prices) {
    return prices.reduce((total, price)=>  total + price,0)
};

console.log(totalPrice(400, 500, 700, 800));


const arrDes = [
    {
        id: '009',
        name: 'abul borkat',
        age: 77
    },
    {
        id: '010',
        name: 'borkat',
        age: 78
    },
    {
        id: '011',
        name: 'borkat ullah',
        age: 79
    },
    {
        id: '012',
        name: 'abul borkat ullah abul',
        age: 99
    },
    {
        id: '013',
        name: 'abul borkat abul',
        age: 33
    },
];

const [first, second, , fourth ] = arrDes;
console.log(second);
// console.log(name);
console.log(arrDes);
console.log(fourth);

const employee = {
  name: "Zia",
  address: {
    city: "Dhaka",
    country: "Bangladesh",
  },
  role: null
};


const {name, address:{city, country}} = employee; // nested destructring.
console.log(name);
console.log(city);
const add = employee.address.city.dhaka?.lol;
console.log(add);
const newRole = employee.role ?? 'backend developer';
console.log(newRole);

function countDown (number) {
    if (number === 0) {
        return;
    }

    console.log(number);
    
    countDown(number - 1)
}

countDown(5)


function factrial (number) {
    if (number === 0 || number === 1) {
        return 1;
    }

    return number * factrial(number - 1)
}

console.log(factrial(5));


function sum (number) {
    if (number === 0) {
        return 0;
    }

    return number + sum(number -1)
}

console.log(sum(5));


const comments = [
    {
        id: 1,
        text: 'greet post!',
        replies: [
            {
                id:2,
                text: 'thank you!',
                replies: [
                    {
                        id:3,
                        text: 'Welcome!',
                        replies: [
                            {
                                id: 4,
                                text:'have a great day!',
                                replies: [],
                            }
                        ]
                    }
                ]
            }
        ]
    }
];

function commentsPrint (comments) {
    comments.forEach(comment => {
        console.log(comment.text);
        
        if (comment.replies.length > 0) {
            commentsPrint(comment.replies)
        }
    });
}

commentsPrint(comments);


const inputText = document.getElementById('input-text');
function fetchText (query) {
    console.log(query);
}

const debouncedSearch = debounce(fetchText, 500);
inputText.addEventListener('input', function (e){
    debouncedSearch( e.target.value)
    // console.log(value);
})


function handleScroll () {
    console.log('scroll:', window.scrollY);
}

const throttleScroll = throttle(handleScroll, 500);
window.addEventListener('scroll', throttleScroll)


const newData = {
    name: 'antor barmon',
    age: 99,
    email: 'antorbarmon996@gmail.com'
}

const jsonString = JSON.stringify(newData);
console.log(jsonString);

const jsonData = `{
    "name": "antor chandra barmon",
    "age":88,
    "mail":"antorbarmon99@gmail.com"
}`;

const jsonParse = JSON.parse(jsonData);
console.log(jsonParse);

// tasks: 

const inputProduct = document.getElementById('input-product');
function productsFetch (query) {
    console.log('searchProducts:', query);
    
}

const searchProducts = debounce(productsFetch, 500);
inputProduct.addEventListener('input', function (event) {
    searchProducts(event.target.value)
});



const deepObj = {
    name: 'alfred antor',
    age: 66,
    mail:'alfred999@gmail.com',
    role: 'backend developr',
    address: {
        city: 'dhaka',
        area: 'mirpur',
        road: '55/77 pallabi road'
    }
};

function deepCopy(object) {
  const deepNew = structuredClone(object);
  console.log(deepNew);
}

deepCopy((deepObj));

function getNestedValue(object, path) {
    let keys = path.split('.');

    let current = object;
    for (const key of keys) {
        if (current == null) return undefined;

        current = current[key]
        
    }

    return current;
}

const user = {
  profile: {
    address: {
      city: "Dhaka",
    },
  },
};

// const userNew = structuredClone(user);
// console.log(userNew.profile.address.city);

console.log(getNestedValue(user, "profile.address.city"));