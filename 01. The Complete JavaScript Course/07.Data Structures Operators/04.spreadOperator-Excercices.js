// 1. Копиране и добавяне в нов масив: Имаш масив const primaryColors = ['red', 'yellow', 'blue'];. Създай нов масив allColors, който съдържа абсолютно същите цветове (чрез spread), но добави накрая и два нови цвята: 'green' и 'purple'.

// const primaryColors = ['red', 'yellow', 'blue'];
// const allColors = [...primaryColors, 'green', 'purle'];
// console.log(allColors);

// • 2. Сливане на два масива (Merging): Имаш два масива с любими храни: const healthy = ['broccoli', 'apple']; и const treats = ['pizza', 'donut'];. Създай един общ масив myMenu, който обединява всички елементи от двата масива на един ред с помощта на spread оператора.

// const healthy = ['broccoli', 'apple'];
// const treats = ['pizza', 'donut'];
// const myMenu = [...healthy, ...treats];
// console.log(myMenu);

// • 3. Подаване на аргументи във функция: Създай функция sumThreeNumbers(a, b, c), която просто събира трите числа и ги отпечатва в конзолата. Имаш масив const numbers = [5, 10, 15];. Извикай функцията, като използваш spread оператора върху масива, за да подадеш трите числа като отделни аргументи.

// function sumThreeNumbers(a, b, c) {
//     console.log(a + b + c);
// }

// const numbers = [5, 10, 15];
// sumThreeNumbers(...numbers);

// • 4. Разделяне на стринг на отделни елементи: Имаш низа const str = 'Jonas';. Създай нов масив letters, в който всяка буква от стринга е отделен елемент, като използваш spread оператора върху str. Добави накрая на масива и един удивителен знак '!'.
// const str = 'Jonas';
// const letters = [...str, "!"];
// console.log(letters);

// • 5. Плитко копиране на обект (Shallow Copy): Имаш обект const originalUser = { name: 'Jonas', age: 32 };. Създай негово пълно копие в нова променлива updatedUser, като използваш spread оператора за обекти. В същото копие веднага добави ново свойство role: 'instructor'.
// const originalUser = { name: 'Jonas', age: 32 };
// const updatedUser = {...originalUser, role: 'instructor'};
// console.log(updatedUser);

// • 6. Презаписване на свойство при копиране на обект: Имаш обект const product = { id: 1, title: 'Book', price: 20 };. Създай нов обект discountedProduct, който е копие на първия, но промени (презапиши) цената му на 15 на същия ред чрез spread оператора.
// const product = {
//     id: 1,
//     title: 'Book',
//     price: 20
// };

// const discountedProduct = {...product, price: 15};
// console.log(discountedProduct);

// 7• . Комбиниране на Деструктуриране и Spread (Уловка): Имаш масив const scores = [85, 90, 95, 100];. Извлечи първия елемент в променлива firstPlace, а за останалите три елемента... изчакай! Спомни си, че Джонас казва, че spread операторът НЕ може да се използва за събиране на останалите елементи при деструктуриране на променливи (това е Rest операторът, който следва). Затова задачата е: Извлечи първия елемент в firstPlace чрез обикновено деструктуриране, а след това на долния ред създай нов масив otherPlaces, като копираш елементите от индекс 1 нататък, ползвайки методи на масиви (като .slice()) и spread.
// const scores = [85, 90, 95, 100];
// const [firstPlace] = scores;
// const otherPlaces = [...scores.slice(1)];
// console.log(firstPlace);
// console.log(otherPlaces);

// • 8. Spread оператор вътре в Template Literal (Внимавай!): Имаш масив const ingredients = ['cheese', 'tomato', 'mushrooms'];. Опитай се да направиш console.log(${...ingredients}); и виж какво ще се случи. Спомни си думите на Джонас: Къде точно е позволено да използваме spread оператора и защо тук ще ти даде грешка? Поправи кода, така че да отпечаташ съставките, разделени със запетая, без да гърми конзолата (например чрез подаване като аргументи в console.log).
// const ingredients = ['cheese', 'tomato', 'mushrooms'];
// /*console.log(`${...ingredients}`); //Syntax Error */
// console.log(...ingredients);

// 9. Сливане на обекти със застъпващи се свойства: Имаш два обекта: const baseConfig = { theme: 'light', showSidebar: true }; и const userConfig = { theme: 'dark', language: 'bg' };. Създай нов обект finalConfig, който обединява двата. Обърни внимание кое свойство theme ще остане в крайния обект – това от първия или това от втория обект (в зависимост от реда на spread-ване)?
// const baseConfig = {
//     theme: 'light',
//     showSidebar: true
// };

// const userConfig = {
//     theme: 'dark',
//     language: 'bg'
// };

// const finalConfig = {...baseConfig, ...userConfig};
// console.log(finalConfig);

/*• 10. Комплексна задача (Ресторантът на Джонас): Имаш обект:
const pizzeria = {
  name: 'Bella Italia',
  mainMenu: ['Margherita', 'Pepperoni'],
  orderPizza: function(ing1, ing2) {
    console.log(`Твоята пица съдържа ${ing1} и ${ing2}!`);
  }
};
Направи две неща наведнъж:
	1. Създай нов масив extendedMenu, който съдържа всички пици от mainMenu, плюс една нова – 'Quattro Formaggi'.
	2. Имаш масив const myIngredients = ['mozzarella', 'prosciutto'];. Извикай метода pizzeria.orderPizza, като използваш spread оператора, за да подадеш съставките от масива.*/
    
// const pizzeria = {
//   name: 'Bella Italia',
//   mainMenu: ['Margherita', 'Pepperoni'],
//   orderPizza: function(ing1, ing2) {
//     console.log(`Твоята пица съдържа ${ing1} и ${ing2}!`);
//   }
// };

// const extendedMenu = [...pizzeria.mainMenu, 'Quattro Formaggi'];
// console.log(extendedMenu);

// const myIngredients = ['mozzarella', 'prosciutto'];
// pizzeria.orderPizza(...myIngredients);