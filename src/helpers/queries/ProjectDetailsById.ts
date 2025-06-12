import { gql } from '@apollo/client';
const PROJECT_DETAIL = gql`query GetProjectDetailById($swId: Int, $id:String!, $readonly: Int, $role: String, $fileId: String, $tl: String, $service: String, $start: Int, $end: Int, $jobId: Int ) {
    getProjectDetailById(swId: $swId, id: $id, readonly: $readonly, role: $role, fileId: $fileId, tl: $tl, service: $service, start: $start, end: $end, jobId: $jobId) {
      id
      sl {
        code
        name
      }
      tl {
        code
        name
      }
      services {
          code
          name
          isAssigned
      }
      files {
        filename
        url
        id
        tls
        tlsArr {
          code
          name
        }
        mtConverted
      }
      settings
      mtConverted
      tmProgress
      isMTEnabled
      engines {
          sl
          tl
          engines
      }
      preTranslationPercentage   
    }
  }`;



export default PROJECT_DETAIL;

