import { sum } from "./sum";

document.getElementById('button').addEventListener('click', () => {
    const res = sum(4,5);
    document.getElementById('result').innerHTML = `Sum of 4 & 5 is: ${res}`
})