

const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];

let string = '';

for (let i = 0; i < friends.length; i++) {
  string += friends[i];

  if (i < friends.length - 1) {
    string += ', ';
  }
}

console.log(string);


const stringJoin = friends.join(', ');

console.log(stringJoin);


const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
];

console.log(cards);


const cardToRemove = 'Карточка-3';

const removeIndex = cards.indexOf(cardToRemove);

cards.splice(removeIndex, 1);

console.log('После удаления:', cards);



const cardToInsert = 'Карточка-6';

cards.splice(2, 0, cardToInsert);

console.log('После добавления:', cards);



const cardToUpdate = 'Карточка-4';

const updateIndex = cards.indexOf(cardToUpdate);

cards.splice(updateIndex, 1, 'Обновленная карточка-4');

console.log('После обновления:', cards);