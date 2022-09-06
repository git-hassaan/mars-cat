interface MyProps{
    targetValue:string,
    translationData:any,
    value:string,
    caseSensitive:boolean,
    replaceAll:Function,
    replaceValue:string
}
const HandleReplaceWith = (
   { targetValue,
    translationData,
    value,
    caseSensitive,
    replaceAll,
    replaceValue}:MyProps ) =>{
    let replacedData:any = [];
        let isReplace = 0;
        for(let i = 0; i < translationData.length; i++) {
            let targetDivContent:any = document?.getElementById('custom-editor'+translationData[i].id);
            let searchVal = value;
            let searchTargetVal = targetValue;
            let searchSourceString = translationData[i].s;
            let searchTargetString = translationData[i].t;
            if(!caseSensitive) {
                searchVal = searchVal?.toLowerCase();
                searchTargetVal = searchTargetVal?.toLowerCase();
                searchSourceString = searchSourceString?.toLowerCase();
                searchTargetString = searchTargetString?.toLowerCase();
            }
            if(searchTargetVal !== "" && isReplace === 0 && searchTargetString.includes(searchTargetVal)) {
                translationData[i].t = replaceAll(searchTargetString, searchTargetVal, replaceValue);
                if(targetDivContent?.innerHTML){
                    targetDivContent.innerHTML = translationData[i].t;
                }
                isReplace = 1;
            }
            if(searchVal!=="" && isReplace === 0 && searchSourceString.includes(searchVal)){
                translationData[i].s = replaceAll(searchSourceString, searchVal, replaceValue);
                isReplace = 1;
            } 
            replacedData.push(translationData[i]);
            // console.log(replacedData)
        }

        return replacedData;
       // setTranslationData(replacedData);
    
}

export default HandleReplaceWith
