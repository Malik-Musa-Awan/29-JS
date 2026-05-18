//Promisification

//Without promise

function promisify(fn){
    return function(...args){
        return new Promise((resolve, reject)=>{
            fn(...args, (err, result)=>{
if(err){return reject(err);}
return resolve(result);
            });
        });
    }
}

function loadScript(src, callback) {
    const script = document.createElement('script');
    script.src = src;

    script.onload = ()=>callback(null, srcipt);
        script.onerror = (err)=>callback(new Error('Error loading'));
        document.head.appendChild(script);
    }

const loadScriptNew=promisify(loadScript);
console.log(loadScriptNew);

    loadScript('testt.js', (err, script)=>{
        if(err){
            console.log(err);
        }else{
            console.log("Script loaded successfully");
        }
    });

    loaadScriptNew('test.js').then((script)=>console.log("Script loaded successfully")).catch((err)=>console.log(err));

    loaadScriptNew('testt.js').then((script)=>console.log("Script loaded successfully")).catch((err)=>console.log(err));

    (async()=>{
        try{
        const result=await loaadScriptNew('test.js');
        // console.log(result);
        console.log("Done");
        }catch(err){
            console.log(err);
        }                   
        
    })();


    
    (async()=>{
        try{
        const result=await loaadScriptNew('testt.js');
        // console.log(result);
        console.log("Done");
        }catch(err){
            console.log(err);
        }                   
        
    })();