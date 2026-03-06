import { useState, useEffect } from "react"
import confetti from "canvas-confetti"
import { motion, AnimatePresence } from "framer-motion"

const quiz = [
{
q:"What is your type in men?",
options:["Devansh","Obviously Devansh","My ex","No one"],
correct:[0,1]
},
{
q:"What height do you prefer?",
options:["5'8","5'10","6 feet","Short king"],
correct:[2]
},
{
q:"Favourite date idea?",
options:["Dinner","Adventure","F1 race","With Devansh"],
correct:[3]
},
{
q:"Best personality trait?",
options:["Funny","Kind","Confident","Devansh"],
correct:[3]
},
{
q:"Perfect guy name?",
options:["Arjun","Rahul","Devansh","Idk"],
correct:[2]
}
]

export default function App(){

const [phase,setPhase]=useState("intro")
const [count,setCount]=useState(3)
const [q,setQ]=useState(0)

const [yesScale,setYesScale]=useState(1)
const [noPos,setNoPos]=useState({})
const [popup,setPopup]=useState("")

/* countdown logic */

useEffect(()=>{

if(phase==="countdown"){

if(count===0){

setPhase("quiz")

}else{

setTimeout(()=>{
setCount(count-1)
},1000)

}

}

},[count,phase])

/* confetti */

function explode(){

confetti({
particleCount:120,
spread:80
})

}

/* choose quiz option */

function choose(i){

if(quiz[q].correct.includes(i)){

explode()

setTimeout(()=>{
setQ(q+1)
},700)

}

}

/* yes */

function yes(){

explode()

setTimeout(()=>{
setPhase("race")
},1200)

}

/* no escape */

function moveNo(){

const x=Math.random()*window.innerWidth*0.8
const y=Math.random()*window.innerHeight*0.7

setNoPos({
position:"absolute",
left:x,
top:y
})

setYesScale(yesScale+0.1)

setPopup("Nice try 😏")

}

/* floating hearts */

const hearts = Array.from({length:20}).map((_,i)=>(

<div
key={i}
className="heart"
style={{
left:Math.random()*100+"%",
animationDuration:(Math.random()*3+3)+"s"
}}
>
❤️
</div>

))

return(

<div style={{
height:"100vh",
display:"flex",
alignItems:"center",
justifyContent:"center"
}}>

{hearts}

<AnimatePresence mode="wait">

{/* INTRO */}

{phase==="intro" && (

<motion.div
key="intro"
initial={{opacity:0}}
animate={{opacity:1}}
exit={{opacity:0}}
className="glassCard"
>

<h1 className="text-3xl mb-8">
Ready for some hard questions?
</h1>

<button
className="bigButton yesBtn"
onClick={()=>setPhase("countdown")}
>
Start
</button>

</motion.div>

)}

{/* COUNTDOWN */}

{phase==="countdown" && (

<motion.h1
key="count"
initial={{scale:0}}
animate={{scale:1.5}}
exit={{opacity:0}}
className="winText"
>

{count===0 ? "GO!" : count}

</motion.h1>

)}

{/* QUIZ */}

{phase==="quiz" && q < quiz.length && (

<motion.div
key={q}
initial={{x:200,opacity:0}}
animate={{x:0,opacity:1}}
exit={{x:-200,opacity:0}}
className="glassCard"
>

<h2 className="text-3xl mb-10">
{quiz[q].q}
</h2>

<div className="grid grid-cols-2 gap-6">

{quiz[q].options.map((o,i)=>(

<button
key={i}
className="bigButton yesBtn"
onClick={()=>choose(i)}
>
{o}
</button>

))}

</div>

</motion.div>

)}

{/* MATCH RESULT */}

{phase==="quiz" && q>=quiz.length && (

<motion.div
initial={{scale:0}}
animate={{scale:1}}
className="glassCard"
>

<h1 className="text-4xl mb-6">
Perfect Match Found
</h1>

<h2 className="text-3xl text-pink-400">
Devansh Sharma ❤️
</h2>

<button
className="bigButton yesBtn mt-8"
onClick={()=>setPhase("ask")}
>
Continue
</button>

</motion.div>

)}

{/* ASK */}

{phase==="ask" && (

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
className="glassCard"
>

<h2 className="text-3xl mb-10">
Do you like Devansh?
</h2>

<button
className="bigButton yesBtn"
style={{transform:`scale(${yesScale})`}}
onClick={yes}
>
Yes
</button>

<button
className="bigButton noBtn"
style={noPos}
onMouseEnter={moveNo}
>
No
</button>

{popup && <p className="mt-4 text-pink-400">{popup}</p>}

</motion.div>

)}

{/* RACE */}

{phase==="race" && (

<motion.div
initial={{opacity:0}}
animate={{opacity:1}}
className="w-full h-full flex flex-col items-center justify-center"
>

<h1 className="text-3xl mb-12">
Devansh racing to Shreya 🏎️
</h1>

<div style={{
width:"80%",
position:"relative",
height:"140px"
}}>

{/* smoke */}

{Array.from({length:20}).map((_,i)=>(

<div
key={i}
className="smoke"
style={{
left:Math.random()*300,
top:80+Math.random()*20,
animationDelay:`${i*0.1}s`
}}
></div>

))}

{/* flames */}

{Array.from({length:10}).map((_,i)=>(

<div
key={"f"+i}
className="flame"
style={{
left:Math.random()*300,
top:90,
animationDelay:`${i*0.05}s`
}}
></div>

))}

<motion.img
src="/car.png"
initial={{x:-300}}
animate={{x:900}}
transition={{duration:3,ease:"easeInOut"}}
style={{
position:"absolute",
height:"90px"
}}
/>

<img
src="/flag.png"
style={{
position:"absolute",
right:"0",
height:"110px"
}}
/>

</div>

<motion.button
initial={{opacity:0}}
animate={{opacity:1}}
transition={{delay:3}}
className="bigButton yesBtn mt-10"
onClick={()=>setPhase("final")}
>
Finish
</motion.button>

</motion.div>

)}

{/* FINAL */}

{phase==="final" && (

<motion.div
initial={{scale:0}}
animate={{scale:1}}
className="glassCard"
>

<h1 className="winText">
Date confirmed 💖
</h1>

<p className="mt-6">
Devansh & Shreya  
Saturday — 7 March
</p>

</motion.div>

)}

</AnimatePresence>

</div>

)

}