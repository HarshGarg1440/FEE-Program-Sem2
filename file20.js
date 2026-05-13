function counter(){
    let count =0;
    return{
        increment:function(){
            count++;
        console.log(count);},
    decrement:function(){
        count--;
        console.log(count);
    }};
}
let c=counter();
c.increment();//1
c.increment();//2
c.decrement();//1
console.log(c.count);        
    
