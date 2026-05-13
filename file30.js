let timer=setTimeout(()=>{
    console.log("This will not run");
},5000);
clearTimeout(timer);