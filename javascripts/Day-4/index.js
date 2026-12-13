// console.log(errll); // refError. 
// console.log(null.name); // typeError.
// console.log(Array(-1)); // rangeError
// console.log(JSON.parse('lol')); // syntaxError.
import cloneDeep from 'lodash/cloneDeep';

// tryCatch. finally):
function parseInput (json) {
    try {
        const res = JSON.parse(json);
        console.log(res);
        

        return res;
        
    } catch (error) {
        console.log(error.message);
        
    }

    finally{
        console.log('parse input data is success!');
    }
}

parseInput('{"name": "John Doe"}');
// parseInput('john'); // showing a error.

// throw: new error throw for using throw.
function sum (a,b) {
    if (a === 0) {
        throw new Error ('matai nosto):');
    }

    const sum = a * b;
    console.log(sum);
    
    return sum;
}

sum(5, 6);
// sum(0, 5);

// custom error: customlly error handiling and showing custom message. here name, stack, message. 

class validitionError extends Error {
    constructor (message, statusCode ) {
        super(message);
        this.name = 'validitionError';
        this.statusCode = statusCode;
    }
};

function ageCount (age) {
    if (age < 18) {
        throw new validitionError("age is under 18!", 69);
    }

    return 'you"re adult!';
}

// ageCount(17); // here showing validitionerror.

try {
    ageCount(69);
} catch (error) {
    if (error instanceof validitionError) {
        console.log(`error name: ${error.name} error status code: ${error.statusCode}`);
    } else {
        console.log(error.message);
        
    }
}

// validate email:

function validitionEmail (email) {
    if (!email) {
        throw new validitionError('give a real email', 'email');
    }

    if (!email.includes('@')) {
        throw new validitionError('added @', 'email');
    }

    return true;
}


function validatePassword(password) {
    if (password.length < 8) {
        throw new validitionError(`Password must be at least 8 characters long (provided: ${password.length})`, 'password');
    }

    return true;
};


try {
    validitionEmail('lolo@gmail.com');
    validatePassword('00090');
} catch (error) {
    if (error instanceof validitionError) {
        console.log(error.message);
        
    }
}


async function A() {
    throw new Error("new error from A");
};

async function B() {
    try {
        await A();
    } catch (error) {
        console.log(error.message);
        throw new Error("new error from B");
    }
};

async function Main() {
    try {
        await B();
    } catch (error) {
        console.log('new error from main.',error.message);
        // throw new Error("new error from main.");
    }
};

Main();


// last attempt:

let users = {
    name: 'abul masud',
    age: 69,
    email: 'abul0069@gmail.com',
    sayAbul () {
        const abulIntro = `${this.name} is a prompt engineer her age ${this.age} and mail ${this.email}`;
        console.log(abulIntro);
    },

    handleClick () {
        const click = `Button clicked by: ${this.name} and her mail: ${this.email}`;
        console.log(click);
        
    }

}
const admin = users;
users = null;

admin.sayAbul();

function sayCall (role, address) {
    console.log(`${this.name} is a ${role}, her has 3 y+ exprience and address ${address}, if you want to contact mail to this ${this.email}`); 
}

const developer = {
    name: 'John doe',
    email: 'doe0009@gmail.com'
};

sayCall.call(developer, 'frontend developer', '23/25 pallabi road pallabi, mirpur-12, dhaka');
sayCall.call(admin, 'backend developer', '23/25 pallabi road pallabi, mirpur-12, dhaka');
sayCall.apply(developer, ['frontend developer', '23/25 pallabi road pallabi, mirpur-12, dhaka']);
const sayBind = sayCall.bind(admin, 'designer', 'sylhet');
sayBind();

const btn = document.querySelector('#button');
btn.addEventListener('click', admin.handleClick.bind(admin) );


// obj:

const userData = {
    name: 'abul borkat',
    age: 66,
    mail: 'borkat55@gmail.com',
    address: {
        city:'dhaka',
        road: 55/67,
        area: 'mirpur-12'
    },
    phone: '000099994',
    links: {
        fb: 'facebook/barkat.com',
        linkdIN: 'linkdIn.com/barkat'
    },
};

const copyData = {...userData}; // shallow copy: just coping top level data, no coping nested or deep data.
copyData.name = 'borkat ullah';
copyData.address.area = 'uttara'; 
console.log(userData.name);
console.log(userData.mail); 
console.log(userData.address.area); // here take copyData's area uttara, because of no coping deep/nested data. so, it's changeable.

const deepCopy = structuredClone(userData);
deepCopy.address.area = 'palton';
console.log(userData.address.area); // here take original area no chanes data, beacuse of here uses deepcopy.
// if has func in obj , can't deep coping, using cloneDeep.
const userData2 = {
    name: 'abul',
    age: 55,
    address: {
        city: 'barishal',
        area: 'banaripara'
    },
    sayUser () {
        console.log(`${this.name} is a user,age:${this.age}`);
    }
}

// const funcWithDeep = cloneDeep(userData2);
// console.log(funcWithDeep);

//obj constrcter:
const newObj = new Object();
newObj.name = 'rahim',
newObj.age = 67

console.log(newObj);
