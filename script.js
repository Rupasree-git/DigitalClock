const parent=document.querySelector('div')
setInterval(()=>{
const time=new Date()
const curr=time.toLocaleTimeString()

parent.textContent=`${curr}`
},1000)