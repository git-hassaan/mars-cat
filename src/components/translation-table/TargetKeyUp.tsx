
const TargetKeyUp=(event:any,menuData:Function)=>{  // 
    var name = event?.key;
    var code = event?.keyCode;
    console.log('TargetKeyUp name: ',name);
    console.log('TargetKeyUp code: ',code);
    if (code === 77 && event?.ctrlKey) {
        menuData('merge');
    }
    
}

export default TargetKeyUp;