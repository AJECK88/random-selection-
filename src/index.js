 function RandomGroupingOftems({ temsSort, groupSize }) {
    const shuffledtems = temsSort.sort(() => Math.random() - 0.5);
    const groupedtems = [];

    for (let i = 0; i < shuffledtems.length; i += groupSize) {
        groupedtems.push(shuffledtems.slice(i, i + groupSize));
    }

    return groupedtems;
}
const temsNumber = 2
const temsSort = ["a" , "b" ,"v" ,"l"]
 const Arrays = RandomGroupingOftems(temsNumber , temsSort )


console.log(Arrays)