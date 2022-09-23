import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = (a: string, projectId: string, tl: string) => {  // 202208181660800028
    console.log(a, ' \n ', projectId, ' \n ', tl);
    let fileId = parseInt(a);
    return gql`query{
   getFileSegmentsByLanguage(fileId:${fileId}, projectId: "${projectId}", tl: "${tl}"){
   sSegmentId
   tSegmentId
   source
   target
   words
   state
   isLocked
}
}`
}


export default GET_FILESEGMENTS_BY_LANGUAGE;

