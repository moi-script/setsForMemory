
// Set() -> collection of values [any], [premitive, object, arrays, ];
// -> as we can see set only contais unique value and stored items but not for setting and getting 
// meaning the actual usage of this is just for temporary usage that we wanted to know if things already existed or not 
// set as a limited part, where in we cant specifically call a check for non primitive value
// best deal to fix it is make our own unique id;

import chalk from "chalk";

// Primitives
// string
// number
// bigint
// boolean
// undefined
// symbol
// null

// Non primitives 
// Arrays
// Objects
// Functions

// const testArr = ['hello', 's', 'd'];
// const testArr2 = ['hello', 's', 'd'];
// const testArr3 = ['hello', 's', 'd'];


function _initFn() {
    sets.add(testArr);
    sets.add(testArr2);
    sets.add(testArr3);
}

// _initFn();

function populateSet() {
    let keyList = [];
    const sets = new Set();
    const arrProcess = Array.from({length : 10}, (_, i) => {
        keyList.push(i);
        return {keys : i, fn : () => {return 'hello' + i }};
    }) 

    arrProcess.forEach((process) => {
        sets.add(process);
    })

    return { keyList, sets }
}


const _gMemory = populateSet();
const keysList = _gMemory.keyList;
const sets = _gMemory.sets;


function checkMemory(sets) {
    let index = 0;
    for(const p of sets.values()) {
        if(p.keys === index) {
            console.log(chalk.red('hehehhe'));

        }
        ++index;
    }
}

checkMemory(sets);









// console.log(sets.values());






// sets.add(testArr); // testArr resides same references in each invocation 
// sets.add(testArr); 
// sets.add(prints);
// sets.add('a');
// sets.add(['hello', 's', 'd']);// will get different pointer | refences, meaning even if it was the same it will be different 
// sets.add('b'); 




