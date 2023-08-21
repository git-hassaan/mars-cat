import { gql } from '@apollo/client';
const GET_PUBLIC_QUERY_LOGS = gql`query GetPublicQueryLogs($projectId: String!, $segmentId: String) {
    getPublicQueryLogs(projectId: $projectId, segmentId: $segmentId)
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

export default GET_PUBLIC_QUERY_LOGS;