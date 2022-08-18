export default function  ClickPropagationFlow(e:any,idx:any,isColor:any,setColor:Function) {
    e['target']['style']['background']='secondary';
      let temp1 = isColor;
      let temp2:any =[];
      temp1.forEach((element:any) => {
       if(element.id===idx){
          let change=!element.propagation;
          element.propagation=change;
          temp2.push(element);
       }else{
          temp2.push(element);
       }
      });
      setColor(temp2);
  }