import useRenderTags from "src/helpers/custom-hooks/RenderTags";

async function MenuData(exec:string,temp:any,targetDivContent:any,onRightClickData:string,selected:string | number,flag:any,checkPropagation:Function){
  //  let targetDivContent:any = document?.getElementById('custom-editor'+selected);
    let sourceDivContent:any = document?.getElementById('source-td'+selected);
  //  let temp= translationData;
   let ret:any =[];
  const {renderTags} = useRenderTags();
  switch (exec) {
    case 'copy':
      // console.log('copy ',selected);
      {onRightClickData && flag==='t' ? 
        navigator?.clipboard?.writeText(onRightClickData).then(function() {
          console.log('Async: Copying to clipboard was successful!');
        }, function(err) {
          console.error('Async: Could not copy text: ', err);
        }):
        navigator?.clipboard?.writeText(flag).then(function() {
          console.log('Async: Copying to Source');
        }, function(err) {
          console.error('Async: Source error: ', err);
        })
      }
    break;

    case 'cut':
      // console.log('cut ',selected);
      navigator?.clipboard?.writeText(onRightClickData).then(function() {
      temp.forEach((element:any) => {
        if(element.id===selected){
          element.t=' ';
          //  console.log('cut ==> ',element.t);
          if(targetDivContent?.innerHTML){
            targetDivContent.innerHTML =' ';
            console.log('cut ==> ',element.t);            
          }
        }
      });
      // setTranslationData(temp);
        ret = temp;
      }, function(err) {
        console.error('Async: Could not copy text: ', err);
      });
    break; 
      
    case 'paste':  
      const text = await navigator?.clipboard?.readText();
      temp.forEach((element:any) => {
        if(element.id===selected)
        {
          let t=element.t;
          element.t=t+' '+text;
          if(targetDivContent?.innerHTML){
            targetDivContent.innerHTML = '<span contenteditable class="editorjs">' + renderTags(t)+' '+ renderTags(text)+'</span>';
            console.log('paste ==> ',element.t);            
          }
        }
      });
      ret = temp;
    break;

    case 'lock':
      if(onRightClickData)
      {
        temp.forEach((element:any) => {
          if(element.id===selected){
            element.state='lock';
          }
        });
        ret = temp;
      }
    break;

    case 'unlock':
      let editorJS = targetDivContent?.querySelector('.editorjs');
      editorJS.contentEditable = true;
      // console.log(editorJS?.contentEditable,' unlock 2',editorJS);
      if(onRightClickData)
      {
        temp.forEach((element:any) => {
          if(element.id===selected){
            element.state='unlock';
          }
        });
        ret = temp;
      }
    break;

    case 'translated':
      if(onRightClickData)
      {
        temp.forEach((element:any) => {
          if(element.id===selected){
            element.state='translated';
          }
        });
        ret = temp;
      }
    break;

    case 'translated':
      if(onRightClickData)
      {
        temp.forEach((element:any) => {
          if(element.id===selected){
            element.state='translated';
          }
        });
        ret = temp;
      }
    break;
        
    case 'draft':
      if(onRightClickData)
      {
        temp.forEach((element:any) => {
          if(element.id===selected){
            element.state='draft';
          }
        });
        ret = temp;
      }
    break;

    case 'merge':
      temp.forEach((element:any,index:number) => {
        if(element.id===selected){
          if(index+1 < temp?.length){
            let next_t= element.t+ ' '+temp[index+1].t;
            let next_s= element.s+ ' '+ temp[index+1].s;
            element.t=  next_t;
            element.s=  next_s;
              temp = temp.filter((item:any)=>item.id !== temp[index+1].id );
          
            if(targetDivContent?.innerHTML){
              targetDivContent.innerHTML = '<span contenteditable class="editorjs"> ' + renderTags(next_t)+' </span>';
                    
            }
            console.log(temp[index].t ,' <--pp');
            ret = temp;
          }             
        }
      });
      let time_go = setTimeout(() => {
        checkPropagation();
        clearTimeout(time_go);
      }, 800);
    break;

    default:

    break;
  }
  return ret;
}

export default MenuData;