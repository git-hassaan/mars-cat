import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = gql`query GetFileSegmentsByLanguage($fileId:Int!,$projectId:String!,$tl:String!,$currentPage:Int!){
   getFileSegmentsByLanguage(fileId:$fileId, projectId: $projectId, tl: $tl , currentPage : $currentPage){
    pagination{    
      totalPages
      currentPage
  }
  segments{
        sSegmentId
        tSegmentId
        source
        target
        words
        state
        isLocked
        tStatusType
        tStatusValue
  }
  
}
  getFileProgress(projectId: $projectId, fileId: $fileId, tl: $tl){
    totalSegments
    totalTranslated
    totalReviewed
    percentTranslated
    percentReviewed
  }
}`;


export default GET_FILESEGMENTS_BY_LANGUAGE;

