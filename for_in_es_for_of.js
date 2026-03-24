let verseny = ['Péter', 'Viktor', 'László', 'Klára', 'Gergő'];

for (let index in verseny){
    console.log(`A versenyben: ${verseny[index]} végzett az ${Number(index)+1}. helyen`);  
}

let szamok = [12, 7, 19, 4, 23, 8, 15, 3, 27, 10];
let parosOsszeg = 0;
for (let szam of szamok){
    if(szam % 2 === 0){
        parosOsszeg += szam
    }
}
