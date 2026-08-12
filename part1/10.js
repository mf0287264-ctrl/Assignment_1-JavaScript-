const person = { name: "John", age: 25 };

function formatPerson(obj) {
  const { name, age } = obj;
  return `${name} is ${age} years old`;
}

console.log(formatPerson(person));
