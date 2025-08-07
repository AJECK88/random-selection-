function RandomGroupingOftems(teamsSort, groupSize) {
    const shuffledtems = teamsSort.slice().sort(() => Math.random() - 0.5);
    const groupedteams = [];

    for (let i = 0; i < shuffledtems.length; i += groupSize) {
        groupedteams.push(shuffledtems.slice(i, i + groupSize));
    }

    return groupedteams;
}
const groupSize = 4;
const teamsSort = ["Ignavin", "Elize", "Persis", "Precious", "sythia", "Blais", "kolins", "k"];
const Arrays = RandomGroupingOftems(teamsSort, groupSize);

if ((teamsSort.length) % groupSize == 0) {

    console.log("The number of teams is not a multiple of the group size. Some teams may be left out.");
}
else{
Arrays.forEach((team, index) => {
    
    console.log(`Team ${index + 1}: ${team.join(", ")}`);
});

}