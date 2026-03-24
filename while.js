tomb = []

while (tomb.length < 10 ){
    let szam = Number(prompt('Adj meg egy 1000-nél kisebb páros számot!'));
    if (szam % 2 == 0 && szam < 1000){
        tomb.push(szam);
    }
}

console.log(tomb.length, tomb);