import { useContext, useState } from "react";
import Box from "../contecst";

function Component() {

    const {color,setColor} = useContext(Box);
   // const {language,setLanguage,info} = useContext(Box);

   return(
    <>
    <h1 style={{ color: color===true? 'grey':'black', backgroundColor:color===true?'black':'white'}}>Hello</h1>
    <button onClick={()=> setColor(false)}>светлая</button>
    <button onClick={()=> setColor(true)}>темная</button>
    </>
   )
//     return (

//         <>
// <h1>
//     {date.name}
// </h1>
// <p>Id: {date.id}</p>
// <p> {date.age}</p>
//         </>
//     )


//  return(
//         <>
//         <p>у вас выбран язык: {language}</p>
//         <h1>{info[language]}</h1>
//         <button onClick={()=>setLanguage('ru')}>ru</button>
//         <button onClick={()=>setLanguage('en')}>en</button>
//         <button onClick={()=>setLanguage('sp')}>sp</button>
        
//         </>
//     )

// return(
//     <>
//     <h4>температура: {date.temp}</h4>
//     <h4>скорость ветра: {date.speed}</h4>
//     <h4>влажность: {date.humidity}</h4>
//     </>
// )
}
export default Component;