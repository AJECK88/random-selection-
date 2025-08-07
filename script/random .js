const forms = document.querySelector("form")
const groupNames = document.querySelector("textarea")
const NumbersOfGroupsDOM = document.querySelector("#number")
const groupsGeneratedTable = document.querySelector(".groups")

forms.addEventListener('submit', (events)=>{
  forms.classList.toggle("disable")
    events.preventDefault();

 const interns = groupNames.value.split(" ").filter(line => line.trim() !== '');
 console.log(interns)
const numberOfGroups = NumbersOfGroupsDOM.value;
console.log(numberOfGroups)
const sizeOfGroup = 2;
 
   
   console.log("you just click me")
  
   // output example

if (
  Math.floor(Math.trunc(interns.length / numberOfGroups)) >= sizeOfGroup &&
  (interns.length % numberOfGroups >= sizeOfGroup ||
    interns.length % numberOfGroups === 0)
) {
  const generatedGroups = generateRandomGroups(interns, numberOfGroups);

/*   groupsGenerated.innerHTML = (generatedGroups); */
 let check ="" ;
 let tableRow =""
  let numberOfnames=""
generatedGroups.forEach( (Members ,index)=>{
  check += `<td> team${index +1}</td>`
  /* getting the data from the array */
  Members.forEach( (events) => {
      check +=`<td>${events}</td>`
      numberOfnames = events.length 
      return   check;
  })
   /* || creating a new rull of the table and removing the save data from the check storage */
   tableRow +=`<tr> ${check} <tr>`;
   check=""
     
     groupsGeneratedTable.innerHTML = `
     <div class = "tableHeader"> <h3> teams Created </h2>  <span unclick = "windows.print()" class= "print">Downlaod</span></div>  
      <table>
                 <tr>
                    <th>teams</th>
                    <th colspan="${numberOfnames}">Name</th>
                 </tr>
                
                  ${tableRow} 
                    
                
            </table>`
})
 


} else {
  
  groupsGeneratedTable.innerHTML=  "Not enough interns to form the required number of groups with each group having at least 2 interns."
  
}
  
})
function generateRandomGroups(persons, numGroups) {
  // Create a copy and shuffle the items using Fisher-Yates shuffle algorithm
  const shuffledItems = [...persons];
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }

  const groups = Array.from({ length: numGroups }, () => []);

  // Distribute items into groups
  for (let i = 0; i < shuffledItems.length; i++) {
    const groupIndex = i % numGroups;

    groups[groupIndex].push(shuffledItems[i]);
  }

  return groups;
}


