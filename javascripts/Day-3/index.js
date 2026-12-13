// import { createElement } from "react";

// first execute sync code. when call sack is empty then working event loop. and execute first mirco tasks then macro tasks.
console.log('sync code first execute):'); 
const nums = [1,2,3,4,5];
for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        console.log(nums[i]);
    }
}

Promise.resolve().then(()=> {
    console.log('micro task. promise resolved):');
});

console.log('third call it):');
function sayCall () {
    console.log('say call....');
}

sayCall();

async function dataCall() {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');

    const data = await res.json();

    console.log(data);
};

dataCall();

setTimeout(() => {
    console.log('timeout!');
    
}, 3000);

console.log('call....');


// Promise:

const newPromise = new Promise ((resolve, rejected)=> {
    const success = true;

    if (success) {
        resolve('promise is success!');
    } else {
        rejected(new Error('promise is rejected!'))
    }
});

console.log(newPromise);

// promise chain:
fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then((res) => res.json())
    .then((user)=> {
     console.log(`user title: ${user.title}`)
     console.log(`status: ${user.completed}`)
    
    })
    .catch((err) => console.log(err))
    .finally(()=> console.log('finally promise is success!'));


Promise.resolve(3)
    .then((x)=> console.log(x * 6)
    )
    .then((x)=> x + 5)
    .then((x) => x *2)
    .catch((err)=> console.log(err))


// promiseAll:
// parallel promise. if all promise fulfilled return a array. if one rejected promise failed.Fail-fast

const ordersCards = document.getElementById('orders');
const productsCards = document.getElementById('productsCards');
async function dashboardData() {
    
    try {
        const [users, products, orders] = await Promise.all ([
            fetch('users.json').then((res)=> {
                if (!res.ok) {
                    console.log('users api call is failled!');
                }
                return res.json()}),
            fetch('products.json').then((res)=> {
                if (!res.ok) {
                    console.log('products api call is failled!');
                }
                return res.json()}),
            fetch('orders.json').then((res)=> {
                if (!res.ok) {
                    console.log('orders api call is failled!');
                }
                return res.json()})
        ]);

        console.log('Users:', users);
        console.log('Products:', products);
        console.log('orders:', orders);

        orders.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.id = item.userId;

            const title = document.createElement('h4');
            title.classList.add('title');
            title.textContent = item.orderId;

            const quantity = document.createElement('p');
            quantity.classList.add('quantity');
            quantity.textContent = item.quantity;

            const status = document.createElement('p');
            status.classList.add('status');
            status.textContent = item.status;

            const orderDate = document.createElement('p');
            orderDate.classList.add('orderDate');
            orderDate.textContent = item.orderDate;
            
            card.append(title, quantity, status, orderDate);
            ordersCards.append(card);
        });

        products.forEach((item) => {
            const product_card = document.createElement('div');
            product_card.classList.add('product-card');
            // product_card.style.background = '#000'
            product_card.dataset = item.id;

            const card_title = document.createElement('h4');
            card_title.classList.add('product-title');
            card_title.textContent = item.title;

            const card_category = document.createElement('p');
            card_category.classList.add('card_category');
            card_category.textContent = item.category;

            const card_price = document.createElement('p');
            card_price.classList.add('product-price');
            card_price.textContent = `$${item.price}`;

            const card_stock = document.createElement('p');
            card_stock.classList.add('product-stock');
            card_stock.textContent = `In stock ${item.stock}`;

            const card_link = document.createElement('a');
            card_link.href = item.id;
            card_link.classList.add('product-btn');
            card_link.textContent = 'Add to cart';


            product_card.append(card_title, card_category,card_price,card_stock,card_link);
            productsCards.append(product_card);
        });

    } catch (error) {
        console.log(error);
    }
    finally {
        console.log('dashboard data is final!');
        
    }
}

dashboardData();


// promise allSettled: promise all settled is a all promise call and if one promise is rejected then others fulfilled promise call.here gives 2 objects: status, value or reson. if fulfilled value, rejected: reason.
// Fail-safe / Wait-all.
const userCards = document.getElementById('users-cards')
async function dashboardDataAllSettled() {
    try {
        const [users, products, orders] = await Promise.allSettled ([
            fetch('users.json').then((res)=> {
                if (!res.ok) {
                    console.log('users api call is failled!');
                }
                return res.json()}),
            fetch('/products.json').then((res)=> {
                if (!res.ok) {
                    console.log('products api call is failled!');
                }
                return res.json()}),
            fetch('orders.json').then((res)=> {
                if (!res.ok) {
                    console.log('orders api call is failled!');
                }
                return res.json()})
        ]);

        console.log('users:', users);
        console.log('chudse');
        
        if (users.status === "fulfilled") {
            console.log(users.value);
        } else {
            console.log(users.reason.message);
        }

        users.forEach((item)=> {
            const user_card = document.createElement('div');
            user_card.classList.add('user-card');
            // user_card.style.background = '#000'
            user_card.textContent = item.id;

            const card_title = document.createElement('h4');
            card_title.classList.add('user-title');
            card_title.textContent = item.name;

            const card_mail = document.createElement('p');
            card_mail.classList.add('user-mail');
            card_mail.textContent = item.email;

            const card_role = document.createElement('p');
            card_role.classList.add('user-role');
            card_role.textContent = item.role;


            user_card.append(card_title, card_mail,card_role);
            userCards.append(user_card);
        });

        if (productsRes.status === "fulfilled") {
            console.log(productsRes.value);
        } else {
            console.log(productsRes.reason.message);
        }

        if (ordersRes.status === "fulfilled") {
            console.log(ordersRes.value);
        } else {
            console.log(ordersRes.reason.message);
        }

        
    } catch (error) {
        console.log(error);
        
    }
    
}

dashboardDataAllSettled();


// last attempt:

function createCounter () {
    let count = 0;
    return function () {
        count++;

        return count;
    }
};

const counter = createCounter();
console.log(counter());
console.log(counter());

// promise: 

const promise = new Promise ((resolve, rejected) => {
    const success = true;

    if (success) {
        resolve('data is success!')
    } else {
        rejected('data isn"t success!')
    }
});

promise.then((result)=> {
    console.log(result);
});

async function  dataCalling(userId) {
    try {
        const res = await fetch(`https://typicode.com{userId}`);
        if (!res.ok) {
            throw new Error('data fetching is failed!')
        }

        const data = await res.json();
        console.log(data);
    } catch (error) {
        console.log('data failed!');
    } finally {
        console.log('success!');
        
    }
}

dataCalling(1);


const myPromise = new Promise ((resolve, rjected)=> {
    const isLogdIn = false;
    if (isLogdIn) {
        resolve('promise is success!')
    } else {
        rjected('promise is failed!')
    }
});

myPromise.then((result)=> {console.log(result)})
        // .then((lol)=> {console.log(lol)})