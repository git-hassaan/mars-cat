
import axios from 'axios';


export async function postRequset( requested_data : any) {

   let data=  JSON.stringify(requested_data?.data);
   let token='qa.ccjk.tech'; // <==== change this <====
   console.log( requested_data?.data,' ',requested_data?.url , ' ',token);
   var config:any = {
    method: 'post',
    url: requested_data?.url, 
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
       'Authorization':'Bearer '+token
    },
    data:data
   };
   
   let resp=await axios(config);
   return resp;
     
}