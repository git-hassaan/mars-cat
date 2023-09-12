import { gql } from '@apollo/client';
const GET_QUERY_LOGS = gql`query GetQueryLogs($projectId: String!, $fileId: String!, $tl:String!) {
    getQueryLogs(projectId: $projectId, fileId: $fileId, tl: $tl)
     {
        id
        segmentId
        content
        user
        createdAt
        answers{
          id
          answer
          username
          createdAt
        }
    }
  
  }`;

export default GET_QUERY_LOGS;