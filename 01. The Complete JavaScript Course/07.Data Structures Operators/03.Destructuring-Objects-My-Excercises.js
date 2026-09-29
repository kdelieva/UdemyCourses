'use strict';

//1. Основно извличане: Имаш обект const book = { title: 'The Hobbit', author: 'J.R.R. Tolkien', pages: 310 };. Деструктурирай го, за да запишеш заглавието и автора в променливи title и author.

// const book = {
//   title: 'The Hobbit',
//   author: 'J.R.R. Tolkien',
//   pages: 310,
// };

// const { title, author } = book;
// console.log(title, author);

/////////////////////////////////////////////////////
//2. Промяна на имената на променливите: Имаш същия обект const book = { title: 'The Hobbit', author: 'J.R.R. Tolkien' };. Извлечи свойствата, но промени имената на променливите така, че заглавието да се запише в bookTitle, а авторът – в bookAuthor.

// const book = {
//   title: 'The Hobbit',
//   author: 'J.R.R. Tolkien',
// };

// const { title: bookTitle, author: bookAuthor } = book;
// console.log(bookTitle, bookAuthor);

///////////////////////////////////////////////////
//3. Стойности по подразбиране (Default values): Имаш обект const laptop = { brand: 'Apple', price: 1200 };. Деструктурирай свойствата brand и color. Тъй като обектът няма свойство color, задай му стойност по подразбиране 'silver'.

// const laptop = {
//   brand: 'Apple',
//   price: 1200,
// };

// const {brand, price, color = 'silver'} = laptop;
// console.log(`Laptop Brand: ${brand}\nLaptop Price: ${price}\nLaptop Color: ${color}`);

///////////////////////////////////////////////////
//4. Комбиниране на нови имена и стойности по подразбиране: Имаш обект const user = { id: 101 };. Извлечи свойството isAdmin (което не съществува в обекта), промени името на променливата на isUserAdmin и ѝ задай стойност по подразбиране false.
// const user = {
//     id: 101
// };

// const {isAdmin: isUserAdmin = false} = user;

// console.log(isUserAdmin);

//5. Мутиране (промяна) на съществуващи променливи: Имаш вече дефинирани променливи let x = 10; let y = 20;. Имаш и обект const coords = { x: 50, y: 100 };. Презапиши стойностите на x и y с тези от обекта. (Помни специалния трик със скобите (), който Джонас показва, когато презаписваме обекти!)
// let x = 10;
// let y = 20;
// const coords = {
//     x: 50,
//     y: 100
// };

// ({ x, y} = coords);
// console.log(x, y);

//6. Вложени обекти (Nested objects): Имаш обект с информация за работно време:
// const restaurant = {
//   openingHours: {
//     fri: { open: 11, close: 23 },
//   }
// };
// Извлечи стойностите за open и close от петък (fri) в отделни променливи с едно-единствено деструктуриране.
// const restaurant = {
//   openingHours: {
//     fri: { open: 11, close: 23 },
//   }
// };

// const {
//    openingHours: {fri: {open, close}}
// } = restaurant;
// console.log(open, close);

//7. Промяна на имена във вложен обект: Като използваш същия обект restaurant от задача 6, извлечи отново open и close за петък (fri), но този път ги запиши в променливи с имена openHour и closeHour.
// const restaurant = {
//   openingHours: {
//     fri: { open: 11, close: 23 },
//   }
// };

// const {openingHours:
//     {fri:
//         {open: openHour, close: closeHour}
//     }
// } = restaurant;
// console.log(openHour, closeHour);


//8. Деструктуриране в параметрите на функция: Създай функция displayProduct, която приема един обект като аргумент. Вместо да деструктурираш обекта вътре в тялото на функцията, деструктурирай го директно в скобите на параметрите. Нека извлича name и price. Извикай функцията с обекта { name: 'Phone', price: 500 } и нека тя отпечата: "Продуктът Phone струва 500 лв."

// function displayProduct({name, price}) {
//     console.log(`Продуктът ${name}, струва ${price} лв.`);
// }

// const myProduct = {
//     name: 'Phone',
//     price: 500
// };

// displayProduct(myProduct);


// 9. Стойности по подразбиране в параметри на функция: Напиши функция orderPizza, която приема обект. Деструктурирай параметрите му директно в скобите: time (със стойност по подразбиране '20:00') и address. Ако извикаш функцията само с адрес: orderPizza({ address: 'Main Str. 1' }), функцията трябва да може да използва часа по подразбиране и да отпечата в конзолата подходящо съобщение.
// function orderPizza({address, time = '20:00'}) {
//     console.log(`Час на доставка: ${time}ч., адрес на доставка: ${address}.`);
    
// }

// orderPizza({
//     address: 'Main Str. 1'
// });


// 10. Комплексен пример (Ресторантът на Джонас): Имаш следния обект:
//const bakery = {
//   name: 'Sweet Shop',
//   location: 'Sofia',
//   categories: ['Cakes', 'Pastries'],
//   mainMenu: ['Croissant', 'Donut', 'Eclair']
// };
// Деструктурирай едновременно името на пекарната (name), второто меню от категорията (използвай деструктуриране на масив за categories – вземи само 'Pastries') и първия десерт от mainMenu ('Croissant').
// const bakery = {
//   name: 'Sweet Shop',
//   location: 'Sofia',
//   categories: ['Cakes', 'Pastries'],
//   mainMenu: ['Croissant', 'Donut', 'Eclair']
// };

// const {name, categories: [ , secondCategory], mainMenu: [firstMenu]} = bakery;

// console.log(name, secondCategory, firstMenu);

//11. Основно извличане: Имаш обект const movie = { title: 'Interstellar', director: 'Christopher Nolan', year: 2014 };. Извлечи свойствата title и director в променливи със същите имена.
// const movie = {
//     title: 'Interstellar',
//     director: 'Christopher Nolan',
//     year: 2014
// };

// const {title, director} = movie;
// console.log(title, director);

//12. Промяна на имената на променливите: Имаш обект const country = { name: 'Bulgaria', capital: 'Sofia' };. Извлечи двете свойства, но промени имената на променливи им съответно на countryName и countryCapital.
// const country = {
//     name: 'Bulgaria',
//     capital: 'Sofia'
// };

// const {name: countryName, capital: countryCapital} = country;
// console.log(countryName, countryCapital);

//13. Стойности по подразбиране (Default values): Имаш обект const smartphone = { model: 'iPhone 16', storage: '128GB' };. Извлечи свойствата model и color. Тъй като обектът няма цвят, задай му стойност по подразбиране 'black'.
// const smartphone = {
//     model: 'iPhone 16',
//     storage: '128GB'
// };

// const {model, color = 'black'} = smartphone;
// console.log(model, color);

//14. Комбиниране на нови имена и стойности по подразбиране: Имаш обект const car = { brand: 'BMW' };. Извлечи свойството isElectric (което не съществува), преименувай променливата на isCarElectric и ѝ задай стойност по подразбиране false.
// const car = {
//     brand: 'BMW'
// };

// const {isElectronic: isCarElectric = false} = car;
// console.log(isCarElectric);

//15. Мутиране на съществуващи променливи: Имаш променливи let score = 10; let level = 1;. Имаш и обект const progress = { score: 95, level: 5 };. Презапиши променливите score и level със стойностите от обекта, като използваш специалния трик с малките скоби ().
// let score = 10;
// let level = 1;

// const progress = {
//     score: 95,
//     level: 5
// };

// ({score, level} = progress);
// console.log(score, level);

//16. Вложени обекти (Nested objects): Имаш обект за времето:
//const weather = {
//   sofia: { temp: 22, condition: 'Sunny' }
// };
//Извлечи стойностите за temp и condition от обекта sofia в отделни променливи чрез едно-единствено деструктуриране на целия обект weather.
// const weather = {
//   sofia: {
//     temp: 22,
//     condition: 'Sunny'
//     }
// };

// const {sofia: {temp, condition}} = weather;
// console.log(temp, condition);

//17. Промяна на имена във вложен обект: Като използваш същия обект weather от задача 6, извлечи отново temp и condition за sofia, но този път ги преименувай на променливи sofiaTemp и sofiaWeather.
// const weather = {
//   sofia: {
//     temp: 22,
//     condition: 'Sunny'
//     }
// };

// const {sofia:
//     {
//         temp: sofiaTemp,
//         condition: sofiaWeather
//     }
// } = weather;

// console.log(sofiaTemp, sofiaWeather);

//18. Деструктуриране в параметрите на функция: Напиши функция showUserInfo, която приема обект. Вместо да използваш obj.name, деструктурирай свойствата директно в кръглите скоби (параметрите) на функцията, за да извлечеш username и age. Извикай я с обекта { username: 'Elena', age: 25 } и нека тя отпечата в конзолата: "Потребителят Elena е на 25 години."

// function showUserInfo({username, age}) {
//     console.log(`Потребителят ${username} е на ${age} години.`);
// }

// showUserInfo({
//     username: 'Elena',
//     age: 25
// });

//19. Стойности по подразбиране в параметри на функция: Напиши функция bookFlight, която приема обект и деструктурира параметрите му директно в скобите: destination и classType (със стойност по подразбиране 'Economy'). Извикай функцията само с дестинация: bookFlight({ destination: 'Paris' }) и нека тя отпечата съобщение в конзолата с дестинацията и класа.

// function bookFlight({destination, classType = 'Economy'}) {
//     console.log(destination, classType);
// }

// bookFlight({destination: "Paris"});

//20. Комплексен пример (Обект + Масиви): Имаш следния обект за музикална група:
//const band = {
//   bandName: 'Coldplay',
//   genres: ['Alternative Rock', 'Pop'],
//   albums: ['Parachutes', 'A Rush of Blood to the Head', 'X&Y']
// };
// Деструктурирай едновременно името на групата (bandName), втория стил от масива genres ('Pop') и първия албум от масива albums ('Parachutes') в една-единствена стъпка от корена на обекта band.
// const band = {
//   bandName: 'Coldplay',
//   genres: ['Alternative Rock', 'Pop'],
//   albums: ['Parachutes', 'A Rush of Blood to the Head', 'X&Y']
// };

// const {bandName, genres: [, secondGenre], albums: [firstAlbum]} = band;
// console.log(bandName, secondGenre, firstAlbum);