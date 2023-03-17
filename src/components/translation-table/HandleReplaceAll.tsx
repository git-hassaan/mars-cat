interface MyProps {
    targetValue: string,
    translationData: any,
    value: string,
    caseSensitive: boolean,
    replaceAll: Function,
    replaceValue: string
}
const HandleReplaceAll = (
    { targetValue,
        translationData,
        value,
        caseSensitive,
        replaceAll,
        replaceValue }: MyProps) => {
    let replacedData: any = [];
    for (let i = 0; i < translationData.length; i++) {
        let targetDivContent: any = document?.getElementById('custom-editor' + translationData[i].id);
        let searchVal = value;
        let searchTargetVal = targetValue;
        let searchSourceString = translationData[i].source;
        let searchTargetString = translationData[i].target;
        if (!caseSensitive) {
            searchVal = searchVal.toLowerCase();
            searchTargetVal = searchTargetVal.toLowerCase();
            searchSourceString = searchSourceString.toLowerCase();
            searchTargetString = searchTargetString.toLowerCase();
        }

        if (searchTargetVal !== "" && searchTargetString.includes(searchTargetVal)) {
            translationData[i].target = replaceAll(searchTargetString, searchTargetVal, replaceValue);

            if (targetDivContent?.innerHTML) {
                targetDivContent.innerHTML = translationData[i].target;
            }

        }

        // if (searchVal !== "" && searchSourceString.includes(searchVal)) {
        //     translationData[i].source = replaceAll(searchSourceString, searchVal, replaceValue);
        // }
        replacedData.push(translationData[i]);
    }

    return replacedData;
    // setTranslationData(replacedData);

}

export default HandleReplaceAll;
