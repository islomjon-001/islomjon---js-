//toq sonlar yig'indisi
let num = 0;

for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) { 
    num += i;
    console.log("Toq sonlar yig'indisi:", num);
  }
}

// so'z teskari
let word = prompt("So'z kiriting:");
let reversed = "";

for (let i = word.length - 1; i >= 0; i--) {
  reversed += word[i];
}
console.log("Teskari so'z:", reversed);

// 5 ga bo'linadigan sonlar

for (let i = 1; i <= 50; i++) {
  if (i % 5 === 0) { 
    console.log(i);
  }
}

// o'nmarta slom dunyo
for (let i = 0; i < 10; i++) {
  console.log("Salom, Dunyo!");
}

// 1 dan 100 gacha bo'lgan sonlar
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

for (let i = 1; i <= 10; i++) {
  if (i % 5 === 0) {
    console.log(i);
  }
}

// 1 dan 5 gacha bo'lgan soni kvadrati
for (let i = 1; i <= 5; i++) {
  console.log(i * i);
}