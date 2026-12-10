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

unparseUnicodily = inp => inp.map(x => x.map(y => unicodify(y))).map((x, i) => (i ? ' ' : '') + x.join(``)).join(`\n`);
unicodify = inp => {
    switch (inp) {
        case '.':
            return '.';
        case '#':
            return '#';
        case '|':
            return '┃';
        case '-':
            return '━';
        case 'F':
            return '┏';
        case '7':
            return '┓';
        case 'L':
            return '┗';
        case 'J':
            return '┛';
    }
}

traceOptions = ['.', '#', '|', '-', 'F', '7', 'L', 'J'];
goodTraceOptions = ['|', '-', 'F', '7', 'L', 'J'];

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

// final(smallInput);


// part 2 ---------------------------------------

smallInput2 = `F-7#F7
L.....
F..JF.
L..7..
F.....
L-J#LJ`;

opposite = dir => {
    switch (dir) {
        case 'N':
            return 'S';
        case 'S':
            return 'N';
        case 'E':
            return 'W';
        case 'W':
            return 'E';
    }
}

// two functions to avoid input collisions; Probably a better way of doing this, but not now.
memoize1 = fn => {
    memo1 = new Map();

    return function (n) {

        if (memo1.has(JSON.stringify(n))) {
            return memo1.get(JSON.stringify(n));
        }
        result = fn(n);
        memo1.set(JSON.stringify(n), result);
        return result;
    }
};

memoize2 = fn => {
    memo2 = new Map();

    return function (n) {

        if (memo2.has(JSON.stringify(n))) {
            return memo2.get(JSON.stringify(n));
        }
        result = fn(n);
        memo2.set(JSON.stringify(n), result);
        return result;
    }
};




getPotentials = ([plot, xi, yi, trace]) => {
    if (trace === '.') {
        const north = plot?.[yi - 1]?.[xi];
        const south = plot?.[yi + 1]?.[xi];
        const east = plot?.[yi]?.[xi + 1];
        const west = plot?.[yi]?.[xi - 1];

        let inputSides = [];
        let potentialSides = [];
        let blockedSides = [];


        if (north === '.') {
            potentialSides.push('N')
        }
        else if (traceOutputs[north]?.includes('S')) {
            inputSides.push('N')
        } else {
            blockedSides.push('N')
        }

        if (south === '.') {
            potentialSides.push('S');
        }
        else if (traceOutputs[south]?.includes('N')) {
            inputSides.push('S')
        } else {
            blockedSides.push('S')
        }

        if (east === '.') {
            potentialSides.push('E');
        }
        else if (traceOutputs[east]?.includes('W')) {
            inputSides.push('E')
        } else {
            blockedSides.push('E')
        }

        if (west === '.') {
            potentialSides.push('W');
        } else if (traceOutputs[west]?.includes('E')) {
            inputSides.push('W')
        } else {
            blockedSides.push('W')
        }

        if (inputSides.length === 2) {
            let newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
            return [newTrace];
        } else if (blockedSides.length === 2) {
            const unblockedSides = (new Set(['N', 'S', 'E', 'W'])).difference(new Set(blockedSides));
            let newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(unblockedSides).size === 2)?.[0];
            return [newTrace]
        } else if ((inputSides.length + potentialSides.length) === 2) {
            const sides = new Set([...inputSides, ...potentialSides])
            let newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
            return [newTrace];
        } else if ((inputSides.length + potentialSides.length) >= 2) {
            // console.log('here2', inputSides, potentialSides);
            let possibleTraces = [];
            if (inputSides.length === 1) {
                possibleTraces = potentialSides.map(ps => [inputSides[0], ps]).map(pt => {
                    // console.log(pt);
                    return Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0]
                });
                // console.log('A1', possibleTraces);
            } else {
                possibleTraces = [];
                potentialSides.forEach((ps1, i1) => {
                    potentialSides.forEach((ps2, i2) => {
                        let pt = [ps1, ps2];
                        // console.log(pt);
                        let thing = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0];
                        possibleTraces.push(thing)

                    })
                })
                // console.log('A2', possibleTraces);
            }

            possibleTraces = Array.from(new Set(possibleTraces.filter(x => !!x)))
            return possibleTraces;
        }
    }

    return []
}

// getPotentials = memoize1(getPotentials);

let nextStepsFn = (x, y) => ({
    "N": [x, y - 1],
    "S": [x, y + 1],
    "E": [x + 1, y],
    "W": [x - 1, y]
})


followPath = ([plot, xi, yi, fromDir, dt]) => {

    let currX = xi;
    let currY = yi;
    let currDT = dt;
    let currFrom = fromDir


    while (!(currX === 0 && currY === 0) || currDT === 0) {


        let nextSteps = {
            "N": [currX, currY - 1],
            "S": [currX, currY + 1],
            "E": [currX + 1, currY],
            "W": [currX - 1, currY]
        }

        let currentTrace = plot?.[currY]?.[currX];

        // quick breakpoints
        if (currY === 0 && currX === plot[0].length - 1 && currFrom !== 'W') {
            console.log('bad top right corner')
            return false;
        }
        if (currY === plot.length - 1 && currX === plot[0].length - 1 && currFrom !== 'N') {
            console.log('bad bottom right corner')
            return false;
        }
        if (currY === plot.length - 1 && currX === 0 && currFrom !== 'E') {
            console.log('bad bottom left corner')
            return false;
        }



        if (currentTrace === '#' || currentTrace === undefined) {
            // console.log('hit wall')
            return false;
        } else if (currentTrace === '.') {
            // console.log('potting', currX, currY, currentTrace, currFrom, currDT);
            let potentialTraces = getPotentials([plot, currX, currY, currentTrace]);
            // console.log('potentialtraces', potentialTraces);

            if (potentialTraces.length === 1) {
                // let newPlot = parseRows(unparse(currentPlot));
                plot[currY][currX] = potentialTraces[0];
                // console.log('one potential', '\n', unparseUnicodily(currentPlot));
                return followPath([plot, currX, currY, currFrom, currDT])
            }

            let potentials = [];
            potentialTraces.forEach((pt, pi) => {
                let newPlot = parseRows(unparse(plot));
                newPlot[currY][currX] = pt;
                // console.log('old', currX, currY, pt, '\n', unparse(plot));
                // console.log('new', currX, currY, pt, '\n', unparse(newPlot));
                let potential = followPath([newPlot, currX, currY, currFrom, currDT]);
                if (potential) {
                    // console.log('pottt', pi, '\n', unparseUnicodily(potential))
                    potentials.push(potential);
                }
            })

            // console.log('potentials', potentials.length)
            return potentials.filter(x => !!x)?.[0] || false;


        } else {

            // console.log('outputs parse \n', unparse(plot))
            // console.log('outputs', currFrom, currX, currY, currentTrace, traceOutputs[currentTrace])
            let dirs = traceOutputs[currentTrace];

            if (!dirs.includes(currFrom)) {
                // console.log('how did i get here');
                return false;
            }

            let headings = dirs.filter(x => x !== currFrom);

            if (headings.length > 1) {
                // console.log('too many');
                return false;
            }

            if (headings.length === 0) {
                // console.log('no dirs');
                return false;
            }

            let heading = headings[0];

            let nextLoc = nextSteps[heading];
            let nextFrom = opposite(heading);

            // console.log('current', currX, currY, currentTrace, currFrom, currDT);

            currX = nextLoc[0];
            currY = nextLoc[1];
            currDT = currDT + 1;
            currFrom = nextFrom;

            // console.log('continuing', currX, currY, currFrom, currDT, currentPlot[currY][currX]);
            // console.log('continuing \n \n', unparseUnicodily(currentPlot))

            // return plot

        }

    }

    // console.log('end', currX, currY, currentPlot[currY][currX], currDT);
    // console.log('endMap \n', unparseUnicodily(currentPlot));
    if (currDT !== plot.flat().filter(x => x !== '#').length) {
        // console.log('did not loop to start')
        return false;
    }
    return plot;


}

followPath = memoize2(followPath)





final2 = inp => {
    console.log(inp)
    const parsed = parseRows(inp);
    const fixedPlot = fixPlot(parsed);
    console.log('fixedPlot \n', unparseUnicodily(fixedPlot));
    const finishedPlot = followPath([fixedPlot, 0, 0, 'S', 0, '0']);
    // console.log(finishedPlot);
    console.log('finishedPlot \n', unparseUnicodily(finishedPlot));
    return calculatePrintTime(finishedPlot);
}

final2(smallInput2);
