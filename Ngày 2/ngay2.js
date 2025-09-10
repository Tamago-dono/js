// Math object

console.log(Math.PI);
console.log(Math.round(1.33)); //lam tron so
console.log(Math.abs(-4)); //gia tri tuyet doi
console.log(Math.ceil(4.1));//lam tron tren
console.log(Math.floor(5.9));//lam tron duoi
console.log(Math.random());// tao so ngau nhien nho hon 1
console.log(Math.min(-100,1,50,11555,68,60));
console.log(Math.max(-100,1,50,11555,68,60));


// console.log(Math.floor(Math.random() * 10));

// var random = Math.floor(Math.random() * 5);

// var bonus = [
//     '10 coins',
//     '20 coins',
//     '30 coins',
//     '40 coins',
//     '50 coins',
// ];

// console.log(bonus[random]);



// Toan tu? 3 ngoi - ternary operator

var course = {
    name: 'Javasript',
    coin: 500
}    

    //theo cach cau lenh dieu kien
if (course.coin > 0) {
    console.log(`${course.coin} Coins`);
} else {
    console.log('Mien~ Phi')
}    

    // toan tu 3 ngoi

var result = course.coin > 0 ? `${course.coin} Coins` : 'Mien~ phi';    
console.log(result);



/*
Vòng lặp - Loop
1.  for - lặp với điều kiện đúng
2.  for/in - lặp qua key của đối tượng
3.  for/of - Lặp qua value của đối tượng
4.  while - Lặp khi điều kiện đúng 
5.  do/while -Lặp ít nhất 1 lần, sau đó lặp khi điều kiện đúng
*/

// 1. For loop

for (var i = 1; i <= 3; i++) {
    console.log(i);
}

var myArray = [
    'Javascipt',
    'PHP',
    'Java',
    'Dart',
    'Ruby',
    'C#'
];

console.log(myArray[5]);

// 2. for/in Loop

var myInfo = {
    name: 'Bui Linh',
    age:48,
    address: 'Ha Nam, Ninh Binh'
};

for (var key in myInfo) {
    console.log(key);
    console.log(myInfo['age']);
};

// 3. for/of Loop

var languages = [
    'Javascript',
    'PHP',
    'HTML',
];

for (var value of  languages) {
    console.log(value);
}

//4. While Loop

var i =0;

while (i < 3) {
    i++;
    console.log(i);
}

//5. do/while Loop

var c =0;

do {
    c++;
    console.log(c);

}while (c < 2);


//break and continue

for ( var  h = 0; h < 10; h++) {
    if(h%2 !== 0){ //bo  qua 
        continue;
    }

    console.log(h);

    if (h >= 3){ // dung lai
        break;
    }
}


// Vong lap long nhau - nested Loop

var arrayCuaToi = [
    [1, 2],
    [3, 4],
    [5, 6]
];

for ( var a = 0; a < arrayCuaToi.length; a++ ) {
    for (var b = 0; b < arrayCuaToi[a].length; b++) {
        console.log(arrayCuaToi[a][b]);
    }
}

// Đệ Quy



