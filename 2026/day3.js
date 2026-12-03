smallInput01 = `#...#
.....
.....
.....
#...#`;

smallInput01b = `#.###
.##.#
##.##
.#.#.
.##.#`;

smallInput02 = `#..#
.##.
.##.
#..#`;

smallInput05 = `#.#.#
.....
#.#.#
.....
#.#.#`;

smallInput30 = `#####
#####
#####
#####
#####`;

TREE = '#';
EMPTY = '.'


parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp.split(``);
};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);

final = inp => {
    const parsed = parseRows(inp);
    const height = parsed.length;
    const width = parsed[0].length;

    let squareCount = 0

    parsed.forEach((row, yi) => {
        row.forEach((tl, xi) => {

            if (tl === TREE) {
                for (let index = 1; index <= (Math.min(height, width)) + 1; index++) {
                    const tr = parsed?.[yi]?.[xi + index];
                    const bl = parsed?.[yi + index]?.[xi];
                    const br = parsed?.[yi + index]?.[xi + index];

                    if (tr === TREE && bl === TREE && br === TREE) {
                        squareCount++
                    }
                }

            }

        })
    })

    return squareCount;
}

// console.log("1", final(smallInput01));
// console.log("1", final(smallInput01b));
// console.log("2", final(smallInput02));
// console.log("5", final(smallInput05));
// console.log("30", final(smallInput30));


/// Part 2

p2SmallInput01 = `#...#
.....
.....
.....
#...#`

p2SmallInput01b = `.#...
....#
.....
#....
...#.`


p2SmallInput06 = `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`

p2SmallInput06b = `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`

p2SmallInput05 = `#.###
.##.#
##.##
.#.#.
.##.#`

p2SmallInput196 = `#######
#######
#######
#######
#######
#######
#######`


final2 = inp => {
    const parsed = parseRows(inp);
    const height = parsed.length;
    const width = parsed[0].length;

    let squareCount = 0

    parsed.forEach((row, yi) => {
        row.forEach((tl, xi) => {



            //  .#...
            //  ....#
            //  .....
            //  #....
            //  ...#.
            
            // tl = x,y
            // tr = x+3,y+1
            // bl = x-1, y+3
            // br = x+2, y+4


            if (tl === TREE) {
                for (let windex = 1; windex <= width; windex++) {
                    for (let hindex = 0; hindex <= height; hindex++) {
                        const tr = parsed?.[yi + hindex]?.[xi + windex];
                        const bl = parsed?.[yi + windex]?.[xi - hindex];
                        const br = parsed?.[yi + hindex + windex]?.[xi - hindex + windex];

                        if (tr === TREE && bl === TREE && br === TREE) {
                            squareCount++
                        }
                    }
                }

            }

        })
    })

    return squareCount;
}

console.log("1", final2(p2SmallInput01));
console.log("1b", final2(p2SmallInput01b));
console.log("6", final2(p2SmallInput06));
console.log("6b", final2(p2SmallInput06b));
console.log("5", final2(p2SmallInput05));
console.log("196", final2(p2SmallInput196));