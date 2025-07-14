import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = gql`query GetFileSegmentsByLanguage($id:Int, $fileId:Int!, $projectId:String!, $tl:String!, $perPage:Int!, $currentPage:Int!, $source:String, $target:String,$caseSensitive:Boolean,$segmentFilters: SegmentFilters, $start: Int, $end: Int, $key: Float) {
   getFileSegmentsByLanguage(id:$id, fileId:$fileId, projectId: $projectId, tl: $tl , perPage: $perPage, currentPage : $currentPage, source : $source, target : $target, caseSensitive : $caseSensitive, segmentFilters: $segmentFilters, start: $start, end: $end, key: $key) {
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
        key
        source
        sourcePlain
        target
        words
        state
        isLocked
        isPropagationOn
        tStatusType
        tStatusValue
        isAT
        errorReport{
          TER 
          editDistance
          shiftOperations
          finalTranslation
        }
        verifyResult{
          level
          type
          message
        }
    }
  }
}`;


export default GET_FILESEGMENTS_BY_LANGUAGE;

