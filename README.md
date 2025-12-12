# JavaScript Digital Clock

***A simple real-time digital clock that updates every second using JavaScript.***

## Code
```js
const parent=document.querySelector('div')
setInterval(()=>{
const time=new Date()
const curr=time.toLocaleTimeString()

parent.textContent=`${curr}`
},1000)
