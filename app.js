// 1-masala: Yoshni hisoblash
// Foydalanuvchidan tugâ€˜ilgan yilini prompt orqali oling.
// Yil string boâ€˜ladi
// Uni numberga oâ€˜giring
// Hozirgi yil 2026 deb oling
// Yoshini hisoblab alert yoki console.log qiling

// let birth = +prompt("Tug‘ilgan yilingizni kiriting");

// let currentYear = 2026;
// let age = currentYear - birth;

// console.log(age);

//=================================================

// 2-masala: Doira yuzasi
// Foydalanuvchidan radiusni oling.
// S = Ï€ * rÂ²
// Math.PI ishlating
// Math.pow() yoki r * r ishlating
// Natijani 2 xonagacha yaxlitlang (toFixed(2))

// let radius = +prompt("Radiusni kiriting");

// let yuza = Math.PI * Math.pow(radius, 2);

// console.log(yuza);

//===========================================================

// 3-masala: 4-darajali ildiz
// Foydalanuvchidan son oling.
// 4-darajali ildizni hisoblang
// Math.pow(son, 1/4) ishlating

// let num = +prompt("sun kiriting");

// let ildiz = Math.pow(num, 1 / 4);

// console.log(ildiz);

//==========================================================

// 4-masala: Valyuta konvertatsiyasi
// Dollar kursi: 12 500 soâ€˜m.
// Foydalanuvchi dollarni string koâ€˜rinishda kiritadi.
// Numberga oâ€˜giring
// Soâ€˜mga aylantiring
// Natijani chiqaring

//==============================================

// 5-masala: Tasodifiy son
// 22dan 99 gacha random son chiqaring.

// let min = 22;
// let max = 99;

// let randomNumber = Math.floor(Math.random() * (max - min)) + min;

// console.log(randomNumber);

//==============================================

// Eng kattasini topish
// Foydalanuvchidan 3 ta son oling.
// Numberga oâ€˜giring
// Math.max() bilan eng kattasini toping

// let num = +prompt("1-sonni kiriting");
// let num2 = +prompt("2-sonni kiriting");
// let num3 = +prompt("3-sonni kiriting");

// let maxnum = Math.max(num, num2, num3);

// console.log(maxnum);

// /=============================================

// Yaxlitlash farqi
// Foydalanuvchi 4.7 sonini kiritsin.
// Quyidagilarni alohida chiqaring:
// Math.round()
// Math.floor()
// Math.ceil()
// Math.trunc()
// Farqini tushuntirib bering.

// let a = 4.7;
// let b = Math.round(a);
// let c = Math.floor(a);
// let d = Math.ceil(a);
// let e = Math.trunc(a);

// console.log(b, c, d, e);

// =============================================

// Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.
// S = a * b
// P = 2 * (a + b)

// let a = 3;
// let b = 5;

// let S = a * b;
// let P = 2 * (a + b);

// console.log(S, P);

//============================================

// Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.
// L = Ï€ * d
// Ï€ = 3.14
// r = d / 2;
// S = Ï€ * r^2

// let d = 4;

// let L = Math.PI * d;
// let S = (Math.PI * Math.pow(d, 2)) / 4;

// console.log(L, S);

//============================================

// Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.
// V = a^3
// S = 6 * a^2

// let a = 5;

// let V = Math.pow(a, 3);
// let S = 6 * Math.pow(a, 2);

// console.log(V, S);

//============================================

// Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.
// V = a * b * c
// S = 2 * (a * b + b * c + a * c)

// let a = 3;
// let b = 4;
// let c = 5;

// let V = a * b * c;
// let S = 2 * (a * b + b * c + a * c);

// console.log(V, S);
//============================================

// Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin.
// M = (a + b) / 2

// let a = 3;
// let b = 4;

// let M = (a + b) / 2;

// console.log(M);
//============================================

// Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.
// c = a2+b2
// P = a + b + c

// let a = 3;
// let b = 4;
// let d = 5;

// let c = Math.pow(a, 2) + Math.pow(b, 2);
// let P = a + b + c;
// console.log(c, P);

//============================================
// Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.
// S1 = Ï€ * r1
// S2 = Ï€ * r2
// S = Ï€ * (r1^2 âˆ’ r2^2).

// let r1 = 8;
// let r2 = 4;

// let S1 = Math.PI * Math.pow(r1, 2);
// let S2 = Math.PI * Math.pow(r2, 2);

// let S3 = S1 - S2;
// console.log(S3);

//============================================

// Begin8. Aylananing uzunligi L berilgan. Uning radiusi R va yuzasi S aniqlansin.
// L = 2 * Ï€ * R
// S = Ï€ * R^2
// Ï€ = 3.14

// let L = 20;

// let R = L / (2 * 3.14);
// let S = 3.14 * Math.pow(R, 2);

// console.log(R, S);

//============================================

// Begin9. Tekislikdagi berilgan ikki nuqta (x1, y1) va (x2, y2) orasidagi L masofa topilsin.
// L = (x1-x2)2 + (y1 - y2)2

// let x1 = 8;
// let x2 = 6;
// let y1 = 5;
// let y2 = 7;

// let L = Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2);

// console.log(L);

//============================================

// Begin10. A, B va C sonlari berilgan. A ni qiymati B ga, B ni qiymati C ga va C ni qiymati A ga almashtirilsin. A, B va C ning yangi qiymatilari ekranga chiqarilsin.

// let a = 4;
// let b = 5;
// let c = 6;

// let temp = a;

// console.log((a = b), (b = c), (c = temp));
//============================================

// Begin11. x ning qiymati berilganda y funksiyaning qiymati aniqlansin.
// y = 4 * (x - 3)^6 - 7 * (x - 3)^3 + 2

// let x = 4;

// let y = 4 * Math.pow(x - 3, 6) - 7 * Math.pow(x - 3, 3) + 2;

// console.log(y);

//============================================

// Begin12. A soni berilgan. A ning darajalarini aniqlovchi programma tuzilsin.
// A^3â€š A^6â€š A^9, A^15

// let a = +prompt("sonni kiriting");
// let n = +prompt("qaysi darajaga oshirmoqchisiz");

// let power = Math.pow(a, n);

// console.log(power);

//============================================

// Begin13. Temperatura Tf (farengeyt) da berilgan. Temperatura qiymatini Tc (gradus selsiy) ga o`tkazuvchi programma tuzilsin.
// Tc = (Tf - 32) * 5/9

// let Tf = +prompt("temperaturani kiriting. (ferengeytda)");
// let Tc = ((Tf - 32) * 5) / 9;

// console.log(Tc);

//============================================

// Begin14. X kg shokolad A so`m turadi va Y kg konfet B so`m turadi. 1 kg shokolad 1 kg konfetdan qancha qimmat turishini aniqlovchi programma tuzilsin.

//============================================

let kilo = 1;
let a = +prompt("1-summani kiriting");
let b = +prompt("2-summani kiriting");

let one = kilo * a;
let two = kilo * b;
let total = one - two;

console.log("1 kg shokolad 1 kg konfetdan" + total + "ga qimmat");
// Begin15. Abdulaziz X kg olmani A soâ€™mdan, Y kg olmani B soâ€™mdan sotib oldi. Abdulaziz jami qancha savdo qilgan?

// let x = +prompt("mahsulot kilosini kiriting");
// let a = +prompt("summani kiriting");
// let y = +prompt("mahsulot kilosini kiriting");
// let b = +prompt("summani kiriting");

// let one = x * a;
// let two = y * b;
// let total = one + two;

// console.log(total);
