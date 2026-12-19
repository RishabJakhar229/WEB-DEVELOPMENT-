
// console.log(process);

// console.log(process.version);  // node.js version

// console.log(process.pid); // process id 

// console.log(process.platform);  // for window --> win32

// console.log(process.uptime()); // seconds since process is up

// setTimeout(()=>{
//     console.log(process.uptime()); // seconds since process is up
// })

// console.log(process.versions);

// console.log(process.arch);

// console.log(process.argv);

let name = process.argv[2]
console.log(`hii , ${name}`);

let num1 = Number( process.argv[2]);
let operator = process.argv[3]
let num2 = Number(process.argv[4]);

if (operator === "+") {
  console.log(num1 + num2);
} else if (operator === "*") {
  console.log(num1 * num2);
}