const gomafu = "ごまっふ";

console.log(gomafu);

// alert('動いてます');

// const gomafu2 = ["gomafu","todos","penguins"];

// console.log(gomafu2.length);

// gomafu2.push("manathi")
// console.log(gomafu2);

const numbers =[1,2,3,4,5,6,7,8];
const double = numbers.map(x => x*2);
console.log(double);

const doubles =numbers.filter(x => x%2 === 0);
console .log(doubles);

const user = {
    name:"gomahu",
    greet:function(){
        console.log("Hello, my name is " + this.name);
    },
};
user.greet();

const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [arr1, arr2];
console.log(combined);

const ids = [1, 2, 3];
const [second,san] = ids;
console.log(second); // 2
console.log(san); // 2

const fishes = {name};

// オブジェクトの分割代入
const user2 = {  age: 30,name2: "John Doe" };
const { name2, age } = user2;
console.log(name2); // "John Doe"
console.log(age);  // 30

let todos = [
    {
    id: 1,
    todo: "gogomafu",
    finish: true,
},
{
    id:2,
    todo: "anko",
    finish: false,
},
{
    id:3,
    todo: "butter",
    finish: true,
}
]

function getIncompleteTodos(todoList) {
    return todoList.filter(todos => !todos.finish);
}
console.log("未完了のToDo:", getIncompleteTodos(todos));


function finishTodo (todooo,idd){
    return todooo.map(i => {
        if(i.id === idd){
            return {...i,finish: true};
        }
        return i;
    });
}


todos = finishTodo(todos, 2);
console.log("更新後のToDoリスト:", todos);
