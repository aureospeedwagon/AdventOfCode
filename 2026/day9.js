smallInput = `..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`;

parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp.split(``);
};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


traceOptions = ['.', '#', '|', '-', 'F', '7', 'L', 'J'];

costs = {
    '.': 0,
    '#': 0,
    '|': 2,
    '-': 3,
    'F': 5,
    '7': 7,
    'L': 11,
    'J': 13,
}

traceOutputs = {
    '.': [],
    '#': [],
    '|': ['N', 'S'],
    '-': ['E', 'W'],
    'F': ['S', 'E'],
    '7': ['S', 'W'],
    'L': ['N', 'E'],
    'J': ['N', 'W']
}




smallPrint = `F-7
|#|
L-J`;

mediumPrint = `F7F-.....7
|||F..|L..
..||FJL-..
...LJF-..J
L..7#L..-7
F..JF-.F7|
|F7#L..|||
|||F...JLJ
||||..---7
LJLJL----J`

calculatePrintTime = plot => {
    let cost = 0;
    plot.forEach((row, yi) => {
        row.forEach((trace, xi) => {
            const positionFactor = 1 + yi + xi * 1000;
            cost += costs[trace] * positionFactor;
            // console.log(xi, yi, trace, costs[trace], positionFactor)
        })
    })
    return cost;
}

// console.log('printTime small', calculatePrintTime(parseRows(smallPrint)));
// console.log('printTime medium', calculatePrintTime(parseRows(mediumPrint)));


fixPlot = plot => {

    // console.log(unparse(plot));
    let fixedTraces = 0;

    plot.forEach((row, yi) => {
        row.forEach((trace, xi) => {

            if (trace === '.') {
                const north = plot?.[yi - 1]?.[xi];
                const south = plot?.[yi + 1]?.[xi];
                const east = plot?.[yi]?.[xi + 1];
                const west = plot?.[yi]?.[xi - 1];

                let inputSides = [];
                let blockedSides = [];


                if (north != '.') {
                    if (traceOutputs[north]?.includes('S')) {
                        inputSides.push('N')
                    } else {
                        blockedSides.push('N')
                    }
                }
                if (south != '.') {
                    if (traceOutputs[south]?.includes('N')) {
                        inputSides.push('S')
                    } else {
                        blockedSides.push('S')
                    }
                }
                if (east != '.') {
                    if (traceOutputs[east]?.includes('W')) {
                        inputSides.push('E')
                    } else {
                        blockedSides.push('E')
                    }
                }
                if (west != '.') {
                    if (traceOutputs[west]?.includes('E')) {
                        inputSides.push('W')
                    } else {
                        blockedSides.push('W')
                    }
                }



                let newTrace;
                if (inputSides.length === 2) {
                    newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
                    if (newTrace) {
                        plot[yi][xi] = newTrace;
                        fixedTraces++
                    }
                } else if (blockedSides.length === 2) {
                    const unblockedSides = (new Set(['N', 'S', 'E', 'W'])).difference(new Set(blockedSides));
                    newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(unblockedSides).size === 2)?.[0];
                    if (newTrace) {
                        plot[yi][xi] = newTrace;
                        fixedTraces++
                    }
                }

            }

        })
    })

    if (fixedTraces > 0) {
        return fixPlot(plot);
    }

    return plot;

}

final = inp => {
    const parsed = parseRows(inp);

    const fixedPlot = fixPlot(parsed);
    // console.log(unparse(fixedPlot));
    const printTime = calculatePrintTime(fixedPlot);

    return printTime;
}

final(smallInput);
