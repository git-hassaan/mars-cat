export default function  ClickPropagationFlow(e:any,idx:any,data:any,setData:Function) {
    e['target']['style']['background']='secondary';
      let temp1 = data;
      let temp2:any =[];
      temp1.forEach((element:any) => {
       if(element.id===idx){
          let change=!element.propagation;
          element.propagation=change;
          console.log(' temp1===> ',element);
          temp2.push(element);
       }else{
          temp2.push(element);
       }
      });
      setData(temp2);
  }