const text = "Wonderful Joyful Happines Time Task Apple";
const pattern = /\b[^aA\s]{6,}\b/g;
const matches = text.match(pattern);
console.log(matches);