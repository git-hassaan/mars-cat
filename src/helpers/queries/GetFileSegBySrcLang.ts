import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = gql`query GetFileSegmentsByLanguage($fileId:Int!,$projectId:String!,$tl:String!,$currentPage:Int!,$source:String,$target:String,$caseSensitive:Boolean,$isEmpty:Boolean) {
   getFileSegmentsByLanguage(fileId:$fileId, projectId: $projectId, tl: $tl , currentPage : $currentPage, source : $source, target : $target, caseSensitive : $caseSensitive, isEmpty : $isEmpty) {
    pagination{    
      totalPages
      currentPage
      totalRecords
    }
    searchCounts { 
        source
        target
        total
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

