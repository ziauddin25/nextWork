import { add,subtract,multiply,divide } from "./module/math.js";
import { debounce, throttle } from "./utils.js";
console.log('hello world');
console.log('additional:',add(55, 66));
console.log('subtract:',subtract(88, 66));
console.log('multiple:',multiply(16, 66));
console.log('divide:',divide(888, 66));

const analyticsBtn = document.getElementById('load-analytics-btn');
analyticsBtn.addEventListener('click', async ()=> {
    const module = await import ('./analytics.js')

    module.trackAnalytics();
});


const productMobiles = [
    {
        id: 'id:01',
        name: 'iPhone 5s',
        price: 3800,
        img:'./imgs/iphone-1.webp'
    },
    {
        id: 'id:02',
        name: 'iphone 12 pro max',
        price: 175999,
        img:'./imgs/iphone-2.avif'
    },
    {
        id: 'id:03',
        name: 'iphone 16',
        price: 121999,
        img:'./imgs/iphone3.png'
    },
    {
        id: 'id:04',
        name: 'iphone 17',
        price: 112999,
        img:'./imgs/iphone-4.webp'
    },
    {
        id: 'id:05',
        name: 'iPhone 14',
        price: 75000,
        img:'./imgs/iphone-14.png'
    },
]

const productLaptops = [
    {
        id: 'id:02',
        name: 'iphone 12 pro max',
        price: 75999,
        img:'./imgs/iphone-2.avif'
    },
    {
        id: 'id:01',
        name: 'iPhone 5s',
        price: 3800,
        img:'./imgs/iphone-1.webp'
    },
    {
        id: 'id:03',
        name: 'iphone 16',
        price: 121999,
        img:'./imgs/iphone3.png'
    },
    {
        id: 'id:05',
        name: 'iPhone 14',
        price: 75000,
        img:'./imgs/iphone-14.png'
    },
    {
        id: 'id:04',
        name: 'iphone 17',
        price: 112999,
        img:'./imgs/iphone-4.webp'
    },
];

const products = [...productMobiles, ...productLaptops];
console.log(products);
const productsCards = document.getElementById('products');

products.map((item)=> {
    const card = document.createElement('div');
    // card.dataset = item.id;
    card.classList.add('card');

    const img = document.createElement('img');
    img.src = item.img;
    img.classList.add('img')

    const title = document.createElement('h2');
    title.classList.add('title');
    title.textContent = item.name;

    const price = document.createElement('p');
    price.textContent = item.price

    card.append(img, title, price);
    productsCards.append(card)
});


const secondProducts = {...products[1], name: 'iphone-44s'};
console.log('secondProducts:',secondProducts);

function productsPrice (...prices) {
    return prices.reduce((total, item)=> {
        return total + item
    },0)
}

const allProducts = products.map((item)=> item.price);
const totalPrice = productsPrice(...allProducts);
console.log('totalPrice:', totalPrice);

// products.reduce((total, item)=> {
//     const totalPrice = total + item.price;
//     console.log(totalPrice);
//     // return totalPrice;
    
// },0)

const [firstProducts] = products;
const {id, name, price} = firstProducts;
console.log(`this is first products, name:${name} id:${id} and current price:${price}BDT.`);

const user = {
  name: "Zia",
  profile: {
    address: {
      city: "Dhaka",
    },
  },
};

const city = user.profile.address?.city;
console.log(city);


// recursion:

function factroialCalculate (number) {
    if (number === 0 || number === 1) {
        return 1;
    }
    
    return number * factroialCalculate(number -1)
}

console.log(factroialCalculate(6));

function sumofNUmbers (number) {
    if (number === 0) {
        return 0;
    }

    return number + sumofNUmbers(number - 1)
}

console.log(sumofNUmbers(5));

const comments = [
    {
        id: 1,
        text: 'great picture!',
        replies: [
            {
                id:2,
                text: 'thank you!',
                replies: [
                    {
                        id: 3,
                        text:'welcome!',
                        replies: [
                            {
                                id: 4,
                                text: 'seen you soon!',
                                replies:[]
                            }
                        ]
                    }
                ]
            }
        ]
    }
];

function commentsTraversal(comments) {
    comments.forEach(comment => {
        console.log(comment.text);
        
        if (comment.replies.length > 0) {
            commentsTraversal(comment.replies)
        }
    });
}

commentsTraversal(comments);

function reverseNumbrs (numbers) {
    if (numbers <= 0) {
        return;
    }

    console.log(numbers);

    return reverseNumbrs(numbers - 1)
}

reverseNumbrs(7);

function reverseString (texts) {
    if (texts === '') {
        return '';
    }

    return reverseString(texts.slice(1)) + texts[0]
}

console.log(reverseString('abul'));

const search = document.getElementById('search-input');
function searchApi (query) {
    console.log('search value:', query);
}

const searchData = debounce(searchApi, 500);
search.addEventListener('input', function(event) {
    searchData(event.target.value)
});

function scrollText () {
    console.log('scroll:', window.scrollY);
}

const throttleFetch = throttle(scrollText, 500);
window.addEventListener('scroll', throttleFetch);


const obj = {
    name:'antor alfred',
    age: 25,
    mail: 'antor0099@gmail.com'
}

const jsonString = JSON.stringify(obj);
console.log(jsonString);
const {name:firstName, mail} = jsonString; 
console.log(firstName);
console.log(mail);


const string = `{
    "name":"abul borkat",
    "age": 99,
    "mail": "barkatabul0099@gmail.com"
}`;

const jsonParse = JSON.parse(string);
console.log(jsonParse);
