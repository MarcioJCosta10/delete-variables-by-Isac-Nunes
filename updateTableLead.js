import fetch from "node-fetch";
import { v4 as uuidv4 } from "uuid";
import readlineSync from "readline-sync"
import process from "process"
import { log } from "console";

let dataLead = {
            "rp": "15000",
        }

async function consultTableLead()
{
    const options = {
        method: "POST",
        headers: {
          "Content-Type"    : "application/json",
          "Authorization"   : "Basic MTYzOjk3NmRmZjlkNGZkNjExODdhNzUyNWQ3NGVkZmFkZGRkNTUwMzI0MGRkOTVhOTMyYjE3YjlkODRjNWU2ZGFjNTc=",
          "ixcSoft"         : "listar"  
        },
        body:JSON.stringify(dataLead)
      };
      let ixcConsult = await fetch("https://assinante.nmultifibra.com.br/webservice/v1/contato", options);

return await ixcConsult.json()

}

const resultLead = await consultTableLead()
const arrayRegisterLead = resultLead.registros

for (let item in arrayRegisterLead){
  let idLead = arrayRegisterLead[item].id
  let fone_celular = arrayRegisterLead[item].fone_celular  
  
  let dataClient = {
  "qtype": "cliente.telefone_celular",
  "query": fone_celular.replace("(","").replace(")","").replace("-","").replace(" ","")
 }
 console.log(dataClient);

}


// async function consultClient()
// {
//   const options = {
//     method: "POST",
//     headers: {
//       "Content-Type"    : "application/json",
//       "Authorization"   : "Basic MTYzOjk3NmRmZjlkNGZkNjExODdhNzUyNWQ3NGVkZmFkZGRkNTUwMzI0MGRkOTVhOTMyYjE3YjlkODRjNWU2ZGFjNTc=",
//       "ixcSoft"         : "listar"  
//     },
//     body:JSON.stringify(dataClient)
//   };
//   let ixcConsult = await fetch("https://assinante.nmultifibra.com.br/webservice/v1/cliente", options);

// return await ixcConsult.json()
// }
// const resultClient = await consultClient()
// console.log(resultClient);

// let dataGetLead = {
//   "qtype": "id",
//   "query": "16590",
//   "oper": "="
// }
// async function getLead()
//   {
//       const options = {
//         method: "POST",
//         headers: {
//           "Content-Type"    : "application/json",
//           "Authorization"   : "Basic MTYzOjk3NmRmZjlkNGZkNjExODdhNzUyNWQ3NGVkZmFkZGRkNTUwMzI0MGRkOTVhOTMyYjE3YjlkODRjNWU2ZGFjNTc=",
//           "ixcSoft"         : "listar"  
//         },
//         body:JSON.stringify(dataGetLead)
//       };
//       let ixcConsult = await fetch("https://assinante.nmultifibra.com.br/webservice/v1/contato/", options);
    
//     return await ixcConsult.json()

// }
// let resultGetLead = await getLead()
// console.log(resultGetLead);
// //passs idLead
// let dataUpdateLead = {

// }
// async function updateLead()
//   {
//   const options = {
//     method: "POST",
//     headers: {
//       "Content-Type"    : "application/json",
//       "Authorization"   : "Basic MTYzOjk3NmRmZjlkNGZkNjExODdhNzUyNWQ3NGVkZmFkZGRkNTUwMzI0MGRkOTVhOTMyYjE3YjlkODRjNWU2ZGFjNTc=",
//       "ixcSoft"         : "listar"  
//     },
//     body:JSON.stringify(dataClient)
//   };
//   let ixcConsult = await fetch("https://assinante.nmultifibra.com.br/webservice/v1/cliente", options);

// return await ixcConsult.json()
// }