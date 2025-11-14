let nums=[2,5,8,7,3]
const nouvNums = nums.map(function(num){return 3*num})
console.log(noms)


const personnes = [
{ nom: "Rami", age: 33, estMember: true },
{ nom: "Fatihi", age: 24, estMember: false },
{ nom: "Chakib", age: 45, estMember: true },
{ nom: "Mounir", age: 37, estMember: false },
];
const nomAgés =personnes.filter(function(pers){return
pers.estMember==true}).map(function(pers){return pers.nom})
console.log(persAgés)

const inscriptions=[
    
{id:10,nom:'Rami',filiere:'DEV'},
{id:11,nom:'Kamali',filiere:'DEV'},
{id:12,nom:'Fahmi',filiere:'DEV'},
{id:13,nom:'Chaouki',filiere:'DEV'}
];

function pureAppendInscription(id,nom,filiere){
return [...inscriptions,{id:id,nom:nom,filiere:filiere}]
}
let appendInscriptions= pureAppendInscription(14,'Fatihi','DEV')
console.log(appendInscriptions)
console.log(inscriptions)