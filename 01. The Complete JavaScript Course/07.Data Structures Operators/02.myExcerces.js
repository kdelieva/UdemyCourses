'use strict';

//1. Основно извличане: Имаш масив const colors = ['red', 'green', 'blue'];. Деструктурирай го, за да запишеш първите два цвята в променливи first и second.
// const colors = ['red', 'green', 'blue'];
// const [first, second] = colors;
// console.log(first, second);

//2. Прескачане на елемент: Имаш масив const fruits = ['apple', 'banana', 'orange', 'grape'];. Извлече първия и третия елемент (apple и orange) в променливи, като прескочиш втория.

const fruits = ['apple', 'banana', 'orange', 'grape'];
const [firstEl, , thirdEl] = fruits;
console.log(firstEl, thirdEl);

//3. Размяна на стойности (Swapping): Имаш две променливи let a = 5; и let b = 10;. Използвай деструктуриране на масив (без трета помощна променлива), за да размениш стойностите им, така че a да стане 10, а b да стане 5.
let a = 5;
let b = 10;

[a, b] = [b, a];
console.log(a, b);

//4. Стойности по подразбиране (Default values): Имаш масив const ratings = [4.5];. Деструктурирай го така, че да вземеш първия елемент в rating1, а втория в rating2. Тъй като втори елемент липсва, задай му стойност по подразбиране 5.
const ratings = [4.5];
const [rating1, rating2 = 5] = ratings;
console.log(rating1, rating2);

//5. Вложени масиви (Nested destructuring): Имаш масив const nested = [2, 4, [6, 8]];. Извлечи числата 2 и 8 в отделни променливи чрез деструктуриране в една стъпка.
const nested = [2, 4, [6, 8]];

const [firstArrNum, , [, nestedArrsecNum]] = nested;
console.log(firstArrNum, nestedArrsecNum);

//6. Връщане на масив от функция: Създай функция getCoordinates(), която просто връща масив с две числа: [42.69, 23.32]. Извикай функцията и деструктурирай резултата веднага в променливи lat и lng.

let getCoordinates = function (coordinates) {
  return coordinates;
};
const [lat, lng] = getCoordinates([42.69, 23.32]);
console.log(lat, lng);

//7. Меню на ресторант (Класически пример от Джонас): Имаш обект ресторант с масив от пици: const cafe = { categories: ['Italian', 'Pizzeria'], starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread'] };. Деструктурирай свойството starterMenu (само по себе си масив) директно, за да вземеш първите две предястия.

const cafe = {
  categories: ['Italian', 'Pizzeria'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread'],
};

const [starterMenuFirst, starterMenuSec] = cafe.starterMenu;
console.log(starterMenuFirst, starterMenuSec);

//8. Игнориране на останалите елементи: Имаш масив const numbers = [1, 2, 3, 4, 5, 6];. Вземи само първите три елемента в променливи x, y и z, а останалите просто игнорирай.
const numbers = [1, 2, 3, 4, 5, 6];
const [first, second, third] = numbers;
console.log(first, second, third);

//9. Промяна на съществуващи променливи: Имаш вече дефинирани променливи let movie1 = 'Inception'; let movie2 = 'Interstellar';. Имаш и масив const newMovies = ['Tenet', 'Dunkirk'];. Презапиши стойностите на movie1 и movie2 с елементите от масива чрез деструктуриране.
let movie1 = 'Inception';
let movie2 = 'Interstellar';
const newMovies = ['Tenet', 'Dunkirk'];

[movie1, movie2] = newMovies;
console.log(movie1, movie2);

//10. Стойности по подразбиране във вложен масив: Имаш масив const data = [1, [2]];. Деструктурирай го така, че да извлечеш 1, 2 и трета стойност от вътрешния масив, която не съществува, но трябва да получи стойност по подразбиране 0.
const data = [1, [2]];
const [firstArrVal1, [secArrVal1, secArrVal2 = 0]] = data;
console.log(firstArrVal1, secArrVal1, secArrVal2);

//------------------------------------
//PART 2

//11. Проверка на индекс и условен оператор: Създай масив const ages = [16, 21, 12];. Деструктурирай първите два елемента. След това използвай if/else или тернарния оператор, за да отпечаташ в конзолата дали първият човек е пълнолетен (над 18 г.).
const ages = [16, 21, 12];
const [firstPersonAge, secondPersonAge] = ages;

const ageResult =
  firstPersonAge >= 18 && secondPersonAge >= 18
    ? 'Both Persons are Adult!'
    : firstPersonAge >= 18
      ? `First Person Age (${firstPersonAge}-years old) is Adult.`
      : secondPersonAge >= 18
        ? `Second Person is Adult (${secondPersonAge}-years old).`
        : 'Both Persons are not Adult!';

console.log(ageResult);

//12. Функции и деструктуриране: Създай функция calculateScoring, която приема масив от две числа (точки от първи и втори полувреме). Деструктурирай масива вътре във функцията, събери двете стойности и върни общия резултат.

function calculateScoring(halftimeArr) {
  const [firstHalf, secHalf] = halftimeArr;

  let result = firstHalf + secHalf;

  return result;
}

console.log(calculateScoring([1.24, 2.24]).toFixed(2));

// 13. Обекти, масиви и тернарен оператор: Имаш обект const user = { name: 'Elena', tasks: ['Clean', 'Code'] };. Извлечи масива tasks чрез точкова нотация, деструктурирай първата задача и използвай тернарен оператор: ако задачата е 'Code', отпечатай "Браво!", ако е нещо друго – "Време е за работа!".
const user = {
  name: 'Elena',
  tasks: ['Clean', 'Code'],
};

const tasks = user.tasks;
const [firstTask] = tasks;

console.log(firstTask === 'Code' ? 'Браво' : 'Време е за работа!');

// 14. Цикъл for и масиви: Имаш масив от масиви: const matrix = [[1, 2], [3, 4], [5, 6]];. Напиши обикновен for цикъл, който обхожда matrix. На всяка стъпка деструктурирай текущия подмасив на две променливи a и b и ги отпечатай.
const matrix = [
  [1, 2],
  [3, 4],
  [5, 6],
];

for (let i = 0; i < matrix.length; i++) {
  let underArray = matrix[i];

  const [a, b] = underArray;
  console.log(a, b);
}

// 15. Стрелкови функции (Arrow Functions): Напиши arrow функция getMinMax, която приема масив от две числа и връща същия масив. Извикай я и деструктурирай върнатия резултат в min и max.

const getMinMax = numArr => numArr;
const [min, max] = getMinMax([12, 11]);
console.log(Math.min(min, max), Math.max(min, max));

//16. "Строг режим" (Strict Mode) и променливи: Увери се, че си пуснала 'use strict';. Имаш масив const profile = ['John', 'Doe'];. Опитай се да деструктурираш елементите в променливи firstName и lastName, без да използваш let или const пред тях. Виж каква грешка ти дава конзолата (това е целта на strict mode!).
const profile = ['John', 'Doe'];
// [firstName, lastName] = profile;
// console.log(firstName, lastName);

//17. Манипулация на масиви (Push/Pop): Създай празен масив mySkills. Използвай метода .push(), за да добавиш три умения (напр. 'HTML', 'CSS', 'JS'). След това деструктурирай първите две умения от вече запълнения масив.
const mySkills = [];
mySkills.push('HTML', 'CSS', 'JS');
const [firstSkill, secondSkill] = mySkills;
console.log(firstSkill, secondSkill);

//18. Предизвикателство с методи за масиви: Имаш масив const friends = ['Peter', 'Steven', 'Jay'];. Използвай метода .includes(), за да провериш дали 'Jay' е в масива. След това деструктурирай първия елемент от масива в променлива bestFriend.
const friends = ['Peter', 'Steven', 'Jay'];
let isFriendHere = friends.includes('Jay');
if (isFriendHere) {
  const [bestFriend] = friends;
  console.log(bestFriend);
} else {
  console.log('Jay is not in the Friends List!');
}

//19. Template Literals (Шаблонни низове): Имаш масив const performance = ['Jonas', 95];. Деструктурирай го на teacherName и score. Използвай шаблонни низове (backticks `), за да отпечаташ: "Преподавателят Jonas оцени проекта с 95 точки."
const performance = ['Jonas', 95];
const [teacherName, score] = performance;
console.log(`Преподавателят ${teacherName} оцени проекта с ${score} точки.`);

//20. Преобразуване на типове (Type Conversion): Имаш масив от стрингове: const stringNumbers = ['10', '20'];. Деструктурирай ги в num1 и num2. Превърни ги в реални числа (използвайки Number()) и ги събери, за да получиш 30.
const stringNumbers = ['10', '20'];
const [num1, num2] = stringNumbers;
let sum = Number(num1) + Number(num2);
console.log(sum);
