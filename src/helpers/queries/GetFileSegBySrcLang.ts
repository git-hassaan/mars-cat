import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = gql`query GetFileSegmentsByLanguage($fileId:Int!,$projectId:String!,$tl:String!,$perPage:Int!,$currentPage:Int!,$source:String,$target:String,$caseSensitive:Boolean,$segmentFilters: SegmentFilters) {
   getFileSegmentsByLanguage(fileId:$fileId, projectId: $projectId, tl: $tl , perPage: $perPage, currentPage : $currentPage, source : $source, target : $target, caseSensitive : $caseSensitive, segmentFilters: $segmentFilters) {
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
        isPropagationOn
        tStatusType
        tStatusValue
        isAT
        verifyResult{
          level
          type
          message
        }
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

