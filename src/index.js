function RandomGroupingOftems(teamsSort, groupSize) {
    const shuffledtems = teamsSort.slice().sort(() => Math.random() - 0.5);
    const groupedteams = [];

    for (let i = 0; i < shuffledtems.length; i += groupSize) {
        groupedteams.push(shuffledtems.slice(i, i + groupSize));
    }

    return groupedteams;
}
const groupSize =6;
const teamsSort = ["c", "d", "e", "f", "g", "h", "i", "j", "k"];
const Arrays = RandomGroupingOftems(teamsSort, groupSize);

Arrays.forEach((team, index) => {
    console.log(`Team ${index + 1}: ${team.join(", ")}`);
});