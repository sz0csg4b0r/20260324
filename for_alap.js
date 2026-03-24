let szamok = [12, 7, 19, 4, 23, 8, 15, 3, 27, 10];

let osszeg = 0;
let legkisebb = szamok[0];

for(let i = 0; i<szamok.length; i++){
    osszeg += szamok[i];
    if( szamok[i]<legkisebb){
        legkisebb=szamok[i]
    }
}

alert('A lista elemeinek összege: ' + osszeg);
alert('A lista minimuma: ' + legkisebb);
console(`Összeg: ${osszeg}, legkisebb elem: ${legkisebb}`);