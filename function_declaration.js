const szamokTomb = [2347, 1289, 4567, 3124, 4892, 1765, 3928, 1456, 2678, 4312, 1987, 3654,
    2789, 4231, 1567, 3876, 2143, 4658, 1324, 2987, 3745, 1892, 4512, 2673, 3398, 1234,
    4789, 2654, 4123, 1789];

console.log(`Összesen ${szamokTomb.length} eleme van a tömbnek.`);

function parosSzamok(szamok){
    let eredmeny = [];
    for(let szam of szamok){
        if(szam % 2 === 0 ){
            eredmeny.push(szam)
        }
    }
    return eredmeny;
}

console.log(parosSzamok(szamokTomb));


