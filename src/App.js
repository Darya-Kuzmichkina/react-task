import { useEffect, useState } from "react";
// 1. Создайте компонент с полем ввода и параграфом. При вводе данных в input отображать
// вводимое значение в параграф текущей страницы
// function App() {
//   const [a,b]= useState("");
//   return (
//     <>
// <input onChange={(e)=> {
//   b(e.target.value)
// }}></input>
// <p>{a}</p>
//     </>
//   );
// }

// 2. Создайте компонент с полем ввода и кнопкой. По клику на кнопку собрать данные из input
// и проверить вводимую строку на палиндром. Результат отображать в консоль
// function App(){
//   const [a,b]= useState("");
//   return (
// <>
// <input onChange={(e)=> {
//   b(e.target.value)
// }}></input>
// <button onClick={e=>{
//   console.log((a=== a.split('').reverse().join(''))? 'полиндром':'неполиндром' );
// }}>click</button>
// </>
//   );
// }

// 3. Создайте компонент с полем ввода и кнопкой. По клику на кнопку собрать данные из input
// и проверить вводимую строку на почту. Результат отображать в консоль
// function App(){
//   const [a,b]=useState('')
//   return(
//     <>
//     <input onChange={e=>{
//       b(e.target.value)
//     }
//     }></input>
//     <button onClick={e=>{
//       console.log(/^[A-Za-z0-9]+@[a-z]+.[a-z]+$/.test(a)? true:false)
//     }}>click</button>
//     </>
//   );
// }

// 4. Создайте компонент с 2 полями ввода и кнопкой. По клику на кнопку собрать данные из
// двух input (2 разных state). Сравнить значения 2 input на равенство. Результат отображать в
// консоль
// function App() {
//   const [a,b]= useState("");
//   const [d,f]= useState("");
//   return (
//     <>
// <input onChange={(e)=> {
//   b(e.target.value)
// }}></input>
// <input onChange={(e)=> {
//   f(e.target.value)
// }}></input>
// <button onClick={()=>console.log(a===d? true: false)
// }>click</button>
//     </>
//   );
// }

// 5. Создайте компонент с полем ввода имени и кнопкой "Привет". При вводе имени в поле и
// нажатии на кнопку, компонент должен отображать приветственное сообщение с именем,
// введенным пользователем

// function App() {
//   const [a,b]= useState("");
 
//   return (
//     <>
// <input onChange={(e)=> b(e.target.value)}></input>
// <button onClick={()=> console.log("hi" ,a)
// }>click</button>
//     </>
//   );
// }

// 6. Создайте компонент с кнопкой "Показать/Скрыть текст". При нажатии на кнопку текст
// должен появляться или исчезать
// function App() {
//   const [a,b]= useState(false);
//   return (
//     <>
//     <p style={{display: !a? 'none':'block'}}>hi</p>
// <button onClick={()=> b(!a) }>click</button>
//     </>
//   );
// }

// 7. Создайте компонент с кнопкой и параграфом для отображения результата счетчика
// (изначально счетчик равен 0). Ваша задача так реализовать функционал, чтобы при клике на
// кнопку автоматически прибавлялась +1 к стейту счетчика
// function App() {
//   const [a,b]= useState(0);
//   return (
//     <>
// <button onClick={()=> b(a+1)}>click</button>
// <p>{a}</p>
//     </>
//   );
// }

// 8. Дополните предыдущую задачу. Создайте компонент с 2 кнопками и параграфом для
// отображения результата счетчика (изначально счетчик равен 0). Ваша задача так
// реализовать функционал, чтобы при клике на кнопку +1 автоматически прибавлялась +1 к
// стейту счетчика, а при клике на кнопку -1, происходило вычитание значения 1
// function App() {
//   const [a,b]= useState(0);
//   return (
//     <>
// <button onClick={()=> b(a+1)}>+1</button>
// <button onClick={()=> b(a-1)}>-1</button>
// <p>{a}</p>
//     </>
//   );
// }

// 9 Дополните предыдущую задачу. Создайте компонент, который отображает счетчик и кнопку
// "Сброс". При нажатии на кнопку, счетчик должен сбрасываться в ноль. Используйте useState,
// чтобы управлять значением счетчика.
// function App() {
//   const [a,b]= useState(0);
//   return (
//     <>
// <button onClick={()=> b(a+1)}>+1</button>
// <button onClick={()=> b(a-1)}>-1</button>
// <button onClick={()=> b(0)}>сброс</button>
// <p>{a}</p>
//     </>
//   );
// }

// 10. Создайте кнопку с названием "Добавить цвет". При клике на эту кнопку цвет шрифта
// заголовка H1 должен измениться. При следующем клике цвет должен вернуться в
// первоначальное состояние. Текст кнопки также должен меняться с "Открыто" на "Закрыто"
// при нажатии на саму кнопку.
// function App() {
//   const [a,b]= useState(false);
//   return (
//     <>
// <button onClick={()=> b(!a)}>Добавить цвет</button>
// <h1 style={{backgroundColor: !a? 'white':'red'}}>{!a? 'Открыто':'Закрыто'}</h1>
//     </>
//   );
// }

// 11. Напишите компонент, включающий в себя выезжающее меню из трех параграфов. По
// нажатию на кнопку "Открыть" меню должно отображаться.
// function App() {
//   const [a,b]= useState(false);
//   return (
//     <>
// <button onClick={()=> b(!a)}>{!a? 'Открыть':'Закрыть'}</button>
// <p style={{display: !a? 'none':'block'}}>hi</p>
// <p style={{display: !a? 'none':'block'}}>hi</p>
// <p style={{display: !a? 'none':'block'}}>hi</p>
//     </>
//   );
// }

// export default App;

// 1. На странице есть кнопка и текст. При каждом нажатии на кнопку число в тексте
// увеличивается на один. useState — хранит число (количество кликов).
// import Button from '@mui/material/Button';
// function App(){
//   const [a,b]= useState(0);
//   return(
//     <>
//     <p>{a}</p>
//     <Button onClick={()=>{
//       b(a+1)
//     }} variant="contained">Click</Button>
    
//     </>
//   );
// }

// 2. На странице есть кнопка и текст. При нажатии на кнопку текст меняется с «Привет» на
// «Пока» и обратно. useState — хранит строку («Привет» или «Пока»).
// import Button from '@mui/material/Button';
// function App(){
//    const [a,b]= useState("Привет");
//   return(
//     <>
//        <p>{a}</p>
//        <Button onClick={()=>{
//      a==="Привет"? b("Пока"): b("Привет")
//      }} variant="contained">Click</Button>
//     </>
//   );
// }

// 3. На странице есть поле для ввода текста и абзац. Всё, что вводится в поле, сразу
// отображается в абзаце. useState — хранит строку с текстом из поля

// import TextField from '@mui/material/TextField';
// function App(){
//    const [a,b]= useState("");
//   return(
//     <>
//        <TextField onChange={e=> b(e.target.value)} id="standard-basic" label="введите текст" variant="standard" />
      
//      <p>{a}</p>
//     </>
//   );
// }

// 4. На странице есть кнопка и абзац с текстом. При нажатии на кнопку текст скрывается, при
// повторном нажатии снова появляется. useState — хранит логическое значение (true/false).
// import Button from '@mui/material/Button';
// function App(){
//    const [a,b]= useState(true);
//   return(
//     <>
    
//       <h1 style={{display: !a? 'none':'block'}}>Hi</h1>
//        <Button onClick={()=>{
// b(!a)
//      }} variant="contained">{a? 'скрыть':'показать'}</Button>
//     </>
//   );
// }

// 5. На странице есть кнопка и абзац. При нажатии на кнопку цвет текста меняется (например,
// с чёрного на красный). useState — хранит текущий цвет текста.

// import Button from '@mui/material/Button';
// function App(){
//    const [a,b]= useState('black');
//   return(
//     <>
    
//        <Button onClick={()=>a==='black'? b('red') : b('black')} variant="contained">click</Button>
//       <h1 style={{color:a}}>Hi</h1>
//     </>
//   );
// }
// 6. На странице есть кнопка и список. При нажатии в список добавляется новый элемент с
// текстом NEW. useState — хранит массив строк
// import Button from '@mui/material/Button';
// import List from '@mui/material/List';
// import ListItem from '@mui/material/ListItem';
// import ListItemText from '@mui/material/ListItemText';

// function App() {
//   const [a, b] = useState([]);

//   return (
//     <div>
//       <Button variant="contained" onClick={() => b([...a, "NEW"])}>Добавить элемент</Button>
//       <List>
//         {a.map((item, index) => (
//           <ListItem key={index}>
//             <ListItemText primary={item} />
//           </ListItem>
//         ))}
//       </List>
//     </div>
//   );
// }
// 7. На странице есть список и кнопка. При нажатии удаляется последний элемент из списка.
// useState — хранит массив элементов.

// import Button from '@mui/material/Button';

// import ListItem from '@mui/material/ListItem';
// import ListItemText from '@mui/material/ListItemText';

// function App() {
//   const [items, setItems] = useState(["Элемент 1", "Элемент 2", "Элемент 3"]);

//   return (
//     <div>
//       <Button variant="contained" onClick={() => setItems(items.slice(0, -1))}>Удалить последний элемент</Button>
//       <ul>
//         {items.map((item, index) => (
//           <ListItem key={index}>
//             <ListItemText primary={item} />
//           </ListItem>
//         ))}
//       </ul>
//     </div>
//   );
// }

// 8. На странице есть картинка и две кнопки («Следующая» и «Предыдущая»). Кнопки
// переключают картинки по массиву (5 шт). useState — хранит индекс текущей картинки.
// import img1 from '../src/1.webp'
// import img2 from '../src/2.webp'
// import img3 from '../src/3.webp'
// import img4 from '../src/4.webp'
//  import Button from '@mui/material/Button';
// function App(){
//   const arr = [img1,img2,img3,img4]
//    const [value, setvalue] = useState(0);
//   return(
//     <>
//       <Button variant="contained" onClick={() => {
//         if(value===0){
//           return;
//         }
//           setvalue(value-1)}}>Предидущая</Button>
//       <img style={{width:300}} src={arr[value]}/>
//       <Button variant="contained" onClick={() => {
//          if(value===arr.length-1){
//           return;
//         }
//         setvalue(value+1)}}>Следующая</Button>

//     </>
//   );
// }

// 1. Сделай компонент со счётчиком. Каждый раз, когда пользователь нажимает кнопку, значение
// счётчика должно отобрадаться в console.log внутри useEffeect
// function App(){
//   const [count,setCount]= useState(0);
//   useEffect(()=>{
//     console.log(count);
    
//   },[count])
//   return(
//     <>
//     <p>{count}</p>
//     <button onClick={()=> setCount(count+1)}>click</button>
//     </>
//   );
// }
// 2. Сделай компонент, который запускает таймер (setInterval) и каждую секунду увеличивает число на
// экране
// function App(){
//   const [time,setTime]= useState(0);
//   useEffect(()=>{
//    const res=setInterval(()=>{
//     setTime(Number(time)+1);
//    },1000)
//     return()=> clearInterval(res)
//   },[time])
//   return(
//     <>
//     <p>{time}</p>

//     </>
//   );
// }
// 3. При монтировании компонента сделай fetch на какой-нибудь API (например,
// https://jsonplaceholder.typicode.com/posts/1) и выведи заголовок поста. 
// function App(){
//   const [title,setTitle]= useState('');
//   async function get() {
//     const response= await  fetch('https://jsonplaceholder.typicode.com/posts/1');
//   const res= await response.json();
//   setTitle(res.title)}
//   useEffect(()=>{
   
//    get()
//   },[title])
//   return(
//     <>
//     <p>{title}</p>

//     </>
//   );
// }
// 4. При монтировании сделай fetch на https://jsonplaceholder.typicode.com/users и отобрази список имён
// пользователей (name).
// function App(){
//   const [a,b]= useState([]);
//   async function get() {
//     const response= await  fetch('https://jsonplaceholder.typicode.com/users');
//   const res= await response.json();
//   b(res);}
//   useEffect(()=>{
//    get();
//   },[]);
//   return(
//     <>
//     <div>{a.map((el)=>(
//       <li>{el.name}</li>
//     ))}</div>

//     </>
//   );
// }
// 5. Сделай компонент, который каждые 10 секунд загружает случайный пост
// (https://jsonplaceholder.typicode.com/posts/{случайное число}) и отображает его заголовок
function App(){
  const [title,setTitle]= useState({title: 'hello'});
  async function get() {
    const response= await  fetch(`https://jsonplaceholder.typicode.com/posts/${Math.floor(Math.random()*100)}`);
  const res= await response.json();
  setTitle(res)}
  useEffect(()=>{
    const set=setInterval(()=>{
      get()

    },10000)
    return ()=> clearInterval(set);
  })
  return(
    <>
   <div>{title.title}</div>

    </>
  );
}
export default App;