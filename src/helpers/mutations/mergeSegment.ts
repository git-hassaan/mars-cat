import { gql } from '@apollo/client';

const MERGE_SEGMENT = gql`mutation MergeSegment($data: MergeSegmentRequest){
    mergeSegment(data: $data){
      key
      sourceSegmentId
      status
      error
      segmentsResponse{
        pagination {    
          totalPages
          currentPage
          totalRecords
        }
        searchCounts { 
          source
          target
          total
        }
        segments {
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
          verifyResult {
            level
            type
            message
          }
        }
      }
  }
 
  }`;

export default MERGE_SEGMENT;