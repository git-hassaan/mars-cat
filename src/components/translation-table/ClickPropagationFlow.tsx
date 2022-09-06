export default function  ClickPropagationFlow(e:any,idx:any,data:any,setData:Function) {
    e['target']['style']['background']='secondary';
      let temp1 = data;
      let temp2:any =[];
      temp1.forEach((element1:any) => {
         element1.forEach((element2:any) => {
            if(element2.id===idx){
               let change=!element2.propagation;
               element2.propagation=change;
            }
         });
      temp2.push(element1);
      });
      setData(temp2);
  }