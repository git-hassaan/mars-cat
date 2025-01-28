import { gql } from '@apollo/client';

const SPLIT_SEGMENT = gql`mutation splitSegmentNew($data: SplitSegmentNewRequest){
  splitSegmentNew(data: $data){
      sourceSegmentId
      key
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

export default SPLIT_SEGMENT;