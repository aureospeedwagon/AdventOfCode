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
