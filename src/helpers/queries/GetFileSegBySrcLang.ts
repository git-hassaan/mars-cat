import { gql } from '@apollo/client';

const GET_FILESEGMENTS_BY_LANGUAGE = (id: string, projectId: string, tl: string, page: number) => {  // 202208181660800028
  let currentPage = parseInt(page.toString());
  let fileId = parseInt(id);
  return gql`query{
   getFileSegmentsByLanguage(fileId:${fileId}, projectId: "${projectId}", tl: "${tl}" , currentPage : ${currentPage}){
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
  }
}
  getFileProgress(projectId: "${projectId}", fileId: ${fileId}, tl: "${tl}"){
    totalSegments
    totalTranslated
    totalReviewed
    percentTranslated
    percentReviewed
  }
}`;

}


export default GET_FILESEGMENTS_BY_LANGUAGE;

