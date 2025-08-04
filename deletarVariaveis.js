import fetch from "node-fetch";
import { v4 as uuidv4 } from "uuid";
import readlineSync from "readline-sync"
import process from "process"



async function consultVariables(contato) {
  const options = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Key Y2hhdGJvdHJvdXRlcjpBR21EOHYxY1RudTVvOGhWd1cySg==",
    },
    body: JSON.stringify({
      id: "cdcf1a57-b136-4d2c-9781-d940a9c743fe",
      to: "postmaster@msging.net",
      method: "get",
      uri: `/contexts/55${contato}@wa.gw.msging.net?$take=100`,
    }),
  };

  let blipConsult = await fetch("https://msging.net/commands", options);
  blipConsult = await blipConsult.json();
  
  console.log({
    total: blipConsult.resource.total,
    variables: blipConsult.resource.items,
  })

  return {
    total: blipConsult.resource.total,
    variables: blipConsult.resource.items,
  };
}

async function deleteVariables(contato) {
  const variable = await consultVariables(contato);

  let counter = 0;
  for (let item of variable.variables) {
    

      const options = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Key Y2hhdGJvdHJvdXRlcjpBR21EOHYxY1RudTVvOGhWd1cySg==",
        },
        body: JSON.stringify({
          id: uuidv4(),
          to: "postmaster@msging.net",
          method: "delete",
          uri: `/contexts/55${contato}@wa.gw.msging.net/${item}`,
        }),
      };
      let deleteVariable = await fetch("https://msging.net/commands", options);
      deleteVariable = await deleteVariable.json();
      console.log({deleteVariable})

      
  }
}
let input = process.argv[2]

deleteVariables(input);

