// 文字列型 (string type) の変数 name の宣言と初期化
const name: string = "TypeScriptの勉強";
// 数値型 (number type) の変数 priority の宣言と初期化
const priority: number = 3;
// Date型の変数 deadline の宣言と初期化
// 2025年10月2日 14:15 で初期化したつもり
const deadline: Date = new Date(2025, 10, 2, 14, 15);
console.log(name, priority, deadline); // console.log は可変長引数を受け取り可能