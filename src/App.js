import { spread } from "axios";
import { useEffect, useState, useCallback, useRef, useReducer } from "react";
import Box from '../src/contecst/index';
import Component from "./Page/Component";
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
// function App(){
//   const [title,setTitle]= useState({title: 'hello'});
//   async function get() {
//     const response= await  fetch(`https://jsonplaceholder.typicode.com/posts/${Math.floor(Math.random()*100)}`);
//   const res= await response.json();
//   setTitle(res)}
//   useEffect(()=>{
//     const set=setInterval(()=>{
//       get()

//     },10000)
//     return ()=> clearInterval(set);
//   })
//   return(
//     <>
//    <div>{title.title}</div>

//     </>
//   );
// }

// 1. При первичном рендеринге загрузите данные пользователя с https://jsonplaceholder.typicode.com/users/1 .
// Отобразите информацию о пользователе в виде карточки. Внутри useState хранится объект пользователя с
// сервера. Обработайте возможные ошибки при обращении к серверу.
// import axios from "axios";
// function App(){
//   const [user,setUser]= useState(null);
//   async function get() {
//     const response=await axios.get('https://jsonplaceholder.typicode.com/users/1');
//     setUser(response.data)
//   }
//   useEffect(()=>{
// get()

//   },[])
//    return(
// <div>
//   <h1>{user.name}</h1>
//   <h2>{user.username}</h2>
//   <h3>{user.email}</h3>
//   <h4>{user.phone}</h4>
//   <p>{user.adress}</p>
//   <p>{user.website}</p>
// </div>
//   );
// }
// 2. При первичном рендеринге загрузите список постов с https://jsonplaceholder.typicode.com/posts .
// Отобразите первые 10 постов в виде списка. Внутри useState хранится массив постов с сервера. 
// import axios from "axios";
// function App(){
//   const [user,setUser]= useState([]);
//   async function get() {
//     const response=await axios.get('https://jsonplaceholder.typicode.com/posts');
//     setUser(response.data)
//   }
//   useEffect(()=>{
// get()

//   },[])
//    return(
// <><ul>
// {user.filter((el,index)=> index<10).map((el)=><li>{el.title}</li>)}
// </ul>
// </>
//   );
// }
// 3. На странице должны отображаться инпут и div c ответом сервера. При первичном рендеринге отправить
// запрос на https://jsonplaceholder.typicode.com/albums?title_like=${query}. При вводе данных в инпут повторно
// отправляйте запрос. Внутри useState хранится массив найденных альбомов. Отобразите результаты поиска
// в виде сетки карточек. (В текущей задаче useEffect вызывает асинхронную функцию не только при
// первичном рендеринге, но и при изменении состояния значения инпута)
// import axios from "axios";
// function App(){
//   const [albums,setAlboms]= useState([]);
//   const [query,setQuerty]= useState('');
//   async function get() {
//     const response=await axios.get(`https://jsonplaceholder.typicode.com/albums?title_like=${query}`);
//     setAlboms(response.data)
//   }
//   useEffect(()=>{
// get()

//   },[query])
//    return(<>
// <input onChange={(e)=>{
//   setQuerty(e.target.value)
// }}></input>
// <div>
//   <ul>{albums.map((el)=>(<li>{el.title}</li>))}</ul>
//    </div>
// </>
//   );
// }
// 4. При первичном рендеринге отправить GET запрос по адресу https://api.ipify.org/?format=json . Результат
// сервера отобразить в заголовок
// import axios from "axios";
// function App(){

//   const [ip,setIp]= useState('');
//   async function get() {
//     const response=await axios.get('https://api.ipify.org/?format=json');
//     setIp(response.data.ip)
//   }
//   useEffect(()=>{
// get()

//   },[])
//    return(<>
// {ip}
// </>
//   );
// }

// useState:
// 1. Создайте компонент, который предоставляет две кнопки: "Показать" и "Скрыть". При
// нажатии на "Показать" отображается текст, а при нажатии на "Скрыть" текст скрывается.
// function App() {
//   const [value, setValue] = useState(true)
//   return (<>
//     <p style={{ display: value ? 'block':'none'}}>Hello</p>
//     <button onClick={() => {
//     setValue(true)
//     }

//     }>Показать</button>
//     <button onClick={() => {
//        setValue(false)
//     }}>Скрыть</button>
//   </>);
// }
// 2. Создайте компонент выбора цвета, который включает 4шт. – button (в качестве textContent:
// red, green, blue, yellow), 1шт. – h1 и позволяет пользователю выбирать цвет. По клику на
// соответствующую кнопку цвет заголовка должен меняться.
// function App(){
//   const [value, setValue] = useState('black')
//   return(
//     <>
//     <button onClick={()=>{
//       setValue('red')
//     }}>red</button>
//     <button onClick={()=>{
//       setValue('green')
//     }}
//     >green</button>
//     <button onClick={()=>{
//       setValue('blue')
//     }}>blue</button>
//     <button onClick={()=>{
//       setValue('yellow')
//     }}>yellow</button>
//     <h1 style={{color: value}}>HELLO</h1>
//     </>
//   );
// }
// 3. Создайте компонент по клику на кнопку проверить значение введенного поля для ввода
// регулярным выражением на почту. В console.log отобразить true если введенная строка
// удовлетворяет регулярному выражению и false в противном случае.
// const App = () => {
//     const [email, setEmail] = useState('');

//     const checkEmail = () => {
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         console.log(emailRegex.test(email));
//     };

//     return (
//         <div>
//             <input
//                 type="text"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="Введите email"
//             />
//             <button onClick={checkEmail}>Проверить</button>
//         </div>
//     );
// };
// 4. Отобразите список элементов массива, кнопку и поле для ввода. По клику на кнопку брать
// значение инпута и добавлять в конец списка массива.
// function App() {
//     const [items, setItems] = useState([]);
//     const [inputValue, setInputValue] = useState('');

//     const addItem = () => {
//         if (inputValue) {
//             setItems([...items, inputValue]);
//             setInputValue('');
//         }
//     };

//     return (
//         <div>
//             <input
//                 type="text"
//                 value={inputValue}
//                 onChange={(e) => setInputValue(e.target.value)}
//                 placeholder="Введите элемент"
//             />
//             <button onClick={addItem}>Добавить</button>
//             <ul>
//                 {items.map((item, index) => (
//                     <li key={index}>{item}</li>
//                 ))}
//             </ul>
//         </div>
//     );
// };

// useEffect:
// 1. Создайте компонент счетчика, который увеличивает значение счетчика на 1 каждую секунду
// с использованием useEffect.

// function App(){
//     const [value,setValue]=useState(0);
//     useEffect(()=>{
//         const res= setInterval(() => {
//             setValue(+value+1)
//         }, 1000);
//         return()=>{ clearInterval(res)}
//     },[value])
//     return(
//         <>
//         <h1>{value}</h1>

//         </>
//     );
// }
// 2. Создайте компонент, который выполняет запрос к API https://api.ipify.org/?format=json и
// отображает полученные данные в заголовок.
// import axios from "axios";
// function App(){
//     const [ip,setIp]=useState('');
//     async function get() {
//         const response= await axios.get('https://api.ipify.org/?format=json')
// setIp(response.data.ip)
//     }
//     useEffect(()=>{
//         get();
//     },[ip])
//     return(<>
//     {ip}
//     </>);
// }
// 3. Создайте компонент, который отображает текущее время и обновляет его каждую секунду.
// function App(){
//     const [value,setValue]=useState(new Date());
//     useEffect(()=>{
//         const res= setInterval(() => {
//             setValue(new Date());
//         }, 1000);
//         return()=>{ clearInterval(res)}
//     },[])

//     return(

//         <>
//         <h1>{value.toLocaleTimeString()}</h1>

//         </>
//     );
// }
// 4. Создайте компонент, который при первичном рендеринге отправляет запрос к API
// http://numbersapi.com/:id с рандомно сгенерированным числом и отображает результат в
// консоль

// import axios from "axios";
// function App(){
//     async function get() {
//         const response= await axios.get(`http://numbersapi.com/${Math.floor(Math.random() * 100) + 1}`)

// console.log(response.data)
//     }
//     useEffect(()=>{
//         get();
//     },[])
//     return(<>
//     </>);
// }
// useCallback:
// 1. Создайте компонент с кнопкой "Увеличить счетчик". При каждом клике на кнопку счетчик
// должен увеличиваться на 1. Используйте useCallback, чтобы оптимизировать обработчик
// клика на кнопке
//  function App(){
//     const [value,setValue]=useState(0);
//     const increment = useCallback(()=>{
//         setValue(el=> el+1);
//     })
//     return (
//         <>
//         <h1>
//             {value}
//         </h1>
//         <button onClick={increment}>click</button>
//         </>
//     )
//  }

// 2. Создайте компонент, который отображает список элементов с кнопками "Удалить". При
// нажатии на кнопку элемент должен быть удален из списка. Используйте useCallback, чтобы
// оптимизировать функцию удаления элемента

// function App() {
//     const [items, setItems] = useState(['эл1', 'эл2', 'эл3']);
//     const remove = useCallback((item) => {

//         setItems(items.filter((el)=>el!==item))
//     })

//     return (
//         <>
//             <ul>
//                 {items.map((item, index) =>
//                     <li key={index}>{item}
//                         <button onClick={()=>{
//                             remove(item)
//                         }}>click</button>
//                     </li>
//                 )}
//             </ul>
//         </>
//     )
// }

// 3. Создайте компонент, который имеет кнопку "Изменить статус". При каждом клике на
// кнопку статус компонента должен меняться между "Активный" и "Неактивный".
// Используйте useCallback, чтобы оптимизировать функцию изменения статуса.
// function App(){
//      const [value, setValue] = useState("Неактивный");
//      const chenge =useCallback(()=>{
// value ==="Активный"? setValue("Неактивный"): setValue("Активный")
//      })
//     return(
//         <>
//         <button onClick={chenge}>click</button>
//         <h1>{value}</h1>
//         </>
//     )
// }

// 4. Создайте компонент, который предоставляет пользователю выбор цвета из списка. При
// выборе цвета, компонент должен отображать выбранный цвет на странице. Используйте
// useCallback, чтобы оптимизировать функцию выбора цвета.

// function App(){
//       const [color, setColor] = useState('');
//       const change =useCallback((value)=>{
// setColor(value)
//       })
//     return(
//         <>
//         <button onClick={()=>{
//             change('red')
//         }}>red</button>
//         <button onClick={()=>{
//             change('blue')
//         }} >blue</button>
//         <button onClick={()=>{
//             change('green')
//         }} >green</button>
//         <button onClick={()=>{
//             change('yellow')
//         }} >yellow</button>
//         <h1 style={{color:color}}>Hello</h1>
//         </>
//     )
// }

// 5. Создайте компонент, который позволяет пользователю добавлять и удалять элементы из
// списка. Используйте useCallback, чтобы оптимизировать функции добавления и удаления
// элементов.

// function App(){
//   const [items, setItems] = useState(['эл1', 'эл2', 'эл3']);
//   const inp=useRef();
//    const remove = useCallback((item) => {

//         setItems(items.filter((el)=>el!==item))
//     })
//     const add = useCallback(() => {

//         setItems([...items,inp.current.value])
//     })
//     return(
//     <>
//     <input ref={inp}/>
//     <button onClick={add}>add</button>
//     <ul>
//            {items.map((item, index) =>
//                     <li key={index}>{item}
//                         <button onClick={()=>{
//                             remove(item)
//                         }}>click</button>
//                     </li>
//                 )} 
//     </ul>
//     </>)
//}
// useContext:
// 1. Используйте useContext, чтобы сохранять данные о текущем пользователе. Отобразите эту
// информацию в компоненте, используя контекст.
// function App (){
//   //  const obj={ id:1, name: 'Dasha',age: 20 }
//     return(
//         <Box.Provider value = {obj}> 
//             <Component/>
//         </Box.Provider>
//     )
// }
// 2. Создайте приложение, где пользователь сможет выбирать язык интерфейса (например,
// английский или испанский). Используйте useContext для сохранения текущего выбранного
// языка и перевода текста в выбранный язык в компонентах.
//  function App (){
// const [language,setLanguage]=useState('ru');
// const info={
//     ru: 'привет',
//     en:'hi',
//     sp:'hola'

// }
// const obj={
//     language: language,
//     setLanguage:setLanguage,
//     info: info
// }
//     return(
//         <Box.Provider value = {obj}> 
//             <Component/>
//         </Box.Provider>
//     )
// }

// 3. Разработайте приложение для отображения текущей погоды. Используйте useContext,
// чтобы хранить информацию о погоде (температура, влажность, скорость ветра и т. д.). В
// компоненте отобразите эту информацию о погоде.

// function App (){

// const obj={
//     temp: 15,
//     speed:20,
//     humidity: 68

// }

//     return(
//         <Box.Provider value = {obj}> 
//             <Component/>
//         </Box.Provider>
//     )
// }
// 4. Разработайте простое приложение для переключения между светлой и темной темами.
// Используйте useContext, чтобы хранить информацию о текущей теме (светлая или темная).
// В компоненте отобразите интерфейс, который позволяет пользователю переключаться
// между темами.
// function App (){
// const [color,setColor] = useState(false);
// const obj = {
//     color:color,
//     setColor:setColor
// }
//     return(
//         <Box.Provider value = {obj}> 
//             <Component/>
//         </Box.Provider>
//     )
// }

// useReducer:
// 1. Создайте компонент счетчика, который может увеличивать, уменьшать, сбрасывать
// значение при нажатии на соответствующие кнопки.


// const reducer = (state, param) => {
//     switch (param) {
//         case '+1':
//             return state + 1;
//         case '-1':
//             return state - 1;
//         case '0':
//             return 0;

//     }
// }
// function App() {
//     const [count, setCount] = useReducer(reducer,0);
//     return (
//         <>
//             <h1>{count}</h1>
//             <button onClick={() => setCount('+1')}>увеличивать</button>
//             <button onClick={() => setCount('-1')}> уменьшать</button>
//             <button onClick={() => setCount('0')}>сбрасывать</button>
//         </>
//     )
// }


// 2. Создайте компонент с текстом и кнопкой. Текст включает 2 состояния «on» и «off». По клику
// на кнопку текст меняется на противоположный

// const reducer = (state, action) => {
//     switch (action) {
//         case 'toggle':
//             return { on: !state.on };
//         default:
//             return state;
//     }
// };

// function App() {
//     const [state, dispatch] = useReducer(reducer, true);

//     return (
//         <div>
//             <h1>{state.on ? 'On' : 'Off'}</h1>
//             <button onClick={() => dispatch('toggle')}>Переключить</button>
//         </div>
//     );
// };


// 3. Создайте компонент отслеживающий вводимое значение в input. Результат отображать в
// h1

// const reducer = (state, param) => {
//   switch (param.action) {
//     case 'setInput':
//       return param.inp;
//     default:
//       return state;
//   }
// };

// function App() {

//   const [state, dispatch] = useReducer(reducer, '');

//   return (
//     <div>
//       <input

//         onChange={(e) => dispatch({ action: 'setInput',inp: e.target.value })}
//       />
//       <h1>{state}</h1>
//     </div>
//   );
// };

// 4. Вам предоставлен массив цветов, таких как red, blue, purple, pink. При клике на кнопку ваша
// задача изменить цвет заголовка на цвет, соответствующий нажатой кнопке.

// const reducer = (state, param) => {
//   switch (param) {
//     case 'red':
//       return 'red'
//     case 'blue':
//       return 'blue'
//     case 'purple':
//       return 'purple'
//     case 'pink':
//       return 'pink'

//   }
// };

// function App() {

//   const [color, setColor] = useReducer(reducer, 'black');

//   return (
//     <div>
//       <h1 style={{ color: color }}>Цветной заголовок</h1>

//       <button onClick={()=> setColor('red') }>red</button>
//       <button onClick={()=> setColor('blue') }>blue</button>
//       <button onClick={()=> setColor('purple') }>purple</button>
//       <button onClick={()=> setColor('pink') }>pink</button>

//     </div>
//   );
// };

// 5. Создайте компонент отслеживающий вводимое значение 2 input. Посчитать сумму 2 input.
// По клику на кнопку отображать результат в консоль

function reducer1(el, param) {
    switch (param.action) {
        case 'add':
            return param.value
    }
}
function reducer2(el, param) {
    switch (param.action) {
        case 'add':
            return param.value
    }
}
function App() {
    const [inp1, setInp1] = useReducer(reducer1, 0)
    const [inp2, setInp2] = useReducer(reducer2, 0)
    return (
        <>
            <input type="number" onChange={(e) => setInp1({ action: 'add', value: +e.target.value })} />
            <input type="number" onChange={(e) => setInp2({ action: 'add', value: +e.target.value })} />
            <button onClick={() => console.log(inp1 + inp2)
            }>click</button>
        </>
    )
}
export default App;
