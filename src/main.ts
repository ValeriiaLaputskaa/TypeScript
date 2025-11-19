//Крок 1: Створення типів товарів
// Базовий тип для товару
type BaseProduct = {
    id: number;
    name: string;
    price: number;
    description?: string; 
};

// Специфічні типи товарів
//Intersection Types (&), щоб поєднати базу і нові поля
type Electronics = BaseProduct & {
    category: 'electronics';
    warrantyPeriod: number;
};

type Clothing = BaseProduct & {
    category: 'clothing';
    size: 'S' | 'M' | 'L' | 'XL';
    material: string;
};

type Book = BaseProduct & {
    category: 'books';
    author: string;
    pages: number;
};


// Крок 2: Створення функцій для пошуку та фільтрації
// Використання generic тип T, що буде означати "Я приймаю будь-який тип T, АЛЕ він обов'язково повинен мати поля як у BaseProduct (id, name, price)"
const findProduct = <T extends BaseProduct>(products: T[], id: number): T | undefined => {
    return products.find(product => product.id === id);
};

const filterByPrice = <T extends BaseProduct>(products: T[], maxPrice: number): T[] => {
    return products.filter(product => product.price <= maxPrice);
};


//Крок 3: Створення кошика
// Generic тип для елемента кошика
type CartItem<T> = {
    product: T;
    quantity: number;
};

// Функція додавання товару в кошик
const addToCart = <T extends BaseProduct>(
    cart: CartItem<T>[], 
    product: T, 
    quantity: number
): CartItem<T>[] => {
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);// перевірка чи є вже такий товар у кошику

    if (existingItemIndex > -1) {//створення копії кошика та оновлення кількость, якщо товар є
        const newCart = [...cart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
    } else {
        // Якщо товару немає додавання нового елементу
        return [...cart, { product, quantity }];
    }
};

// Підрахунок загальної вартості
const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
    return cart.reduce((total, item) => {
        return total + (item.product.price * item.quantity);
    }, 0);
};


//Крок 4: Використання функцій

// 1. Створення тестових даних
const phones: Electronics[] = [
    { id: 1, name: "iPhone 15", price: 35000, category: 'electronics', warrantyPeriod: 12 },
    { id: 2, name: "Samsung S24", price: 32000, category: 'electronics', warrantyPeriod: 24 }
];

const tshirts: Clothing[] = [
    { id: 3, name: "Black T-Shirt", price: 500, category: 'clothing', size: 'M', material: 'Cotton' },
    { id: 4, name: "Jeans", price: 1500, category: 'clothing', size: 'L', material: 'Denim' }
];

const books: Book[] = [
    { id: 5, name: "TypeScript Handbook", price: 800, category: 'books', author: "Microsoft", pages: 400 }
];

console.log("Тестування пошуку");
const foundPhone = findProduct(phones, 1); // Завдяки Generics, foundPhone має тип 'Electronics | undefined', а не просто 'BaseProduct'
console.log("Знайдений телефон:", foundPhone);

const foundShirt = findProduct(tshirts, 3);
console.log("Знайдена футболка:", foundShirt);

console.log("\nТестування фільтрації");
const cheapItems = filterByPrice(tshirts, 1000);
console.log("Товари дешевші за 1000:", cheapItems);

console.log("\nТестування кошика");
let myCart: CartItem<BaseProduct>[] = [];

if (foundPhone) {
    myCart = addToCart(myCart, foundPhone, 1);
}
if (foundShirt) {
    myCart = addToCart(myCart, foundShirt, 2); 
}

// Додавання книги
myCart = addToCart(myCart, books[0], 1);

console.log("Вміст кошика:", JSON.stringify(myCart, null, 2));

const total = calculateTotal(myCart);
console.log("Загальна вартість:", total + " грн");