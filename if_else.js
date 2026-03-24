let szam = prompt('Kérünk egy számot!');

if (szam % 2 == 0){
    console.log('A megadott szám páros')
}
else{
    console.log('A megadott szám páratlan')
}

let jegy = Number(prompt('Milyen érdemjegyet szerzett a Lil Steve!'));
switch (jegy){
    case 1:
        console.log('A jegyed elégtelen');
        break;
    case 2:
        console.log('A jegyed elégséges');
        break;
    case 3:
        console.log('A jegyed közepes');
        break;
    case 4:
        console.log('A jegyed jó');
        break;
    case 5:
        console.log('A jegyed jeles');
        break;
    default:
        console.log('Nem adtál meg helyes értéket...');
        break;
}
