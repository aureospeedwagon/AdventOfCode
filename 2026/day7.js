smallInput = `A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`;

parseRows = inp => inp.split(`\n`).map(x => parseRow(x));

parseRow = inp => {
    return parseInstruction(inp.split(' '));
};

unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


parseInstruction = inp => {
    // console.log('inp', inp)
    if (inp.includes('at')) {
        return {
            id: inp[0],
            type: 'at',
            location: inp[3].split(',').map(x => Number(x)),
            handled: false
        }
    } else if (inp.includes('from')) {
        return {
            id: inp[0],
            type: 'from',
            parent: inp[4],
            offset: inp[2].split(',').map(x => Number(x)),
            handled: false
        }
    } else if (inp.includes('between')) {
        return {
            id: inp[0],
            type: 'between',
            parents: [inp[3], inp[5]],
            handled: false
        }
    } else {
        console.log('As the days go by')
    }
}

solveAt = (inp, locMap) => {
    locMap.set(inp.id, inp.location);
    return true;
}

solveFrom = (inp, locMap) => {
    if (!locMap.has(inp.parent)) {
        return false;
    }

    const [pX, pY] = locMap.get(inp.parent);
    const [dX, dY] = inp.offset;

    locMap.set(inp.id, [pX + dX, pY + dY]);
    return true;
}

solveBetween = (inp, locMap) => {
    const [p1, p2] = inp.parents;
    if (!(locMap.has(p1) && locMap.has(p2))) {
        return false;
    }

    const [x1, y1] = locMap.get(p1);
    const [x2, y2] = locMap.get(p2);

    const midpoint = [(x1 + x2) / 2, (y1 + y2) / 2]

    locMap.set(inp.id, midpoint);
    return true;
}




final = inp => {
    const instructions = parseRows(inp);

    const locationsMap = new Map();

    for (let index = 0; index < instructions.length; index++) {
        instructions.forEach((inst, i) => {
            // console.log('inst', inst)
            if (!inst.handled) {
                switch (inst.type) {
                    case 'at':
                        inst.handled = solveAt(inst, locationsMap);
                        break;
                    case 'from':
                        inst.handled = solveFrom(inst, locationsMap);
                        break;
                    case 'between':
                        inst.handled = solveBetween(inst, locationsMap);
                        break;
                    default:
                        console.log('Talking Heads');
                        inst.handled = false;
                        break;
                }
            }

        })
    }

    return locationsMap.get('SHOVEL').join();
}

// final(smallInput);

// part 2


//// useless, not some kind of visual trick
// plotMap = (inpMap, gridsize) => {
//     let plot = new Array(gridsize);
//     plot.fill([])
//     plot = plot.map(x => new Array(gridsize).fill('.'));

//     inpMap.forEach(inp => {
//         const x = Math.round( (inp[0]-10000) / 100)
//         const y = Math.round( (inp[1]-10000) / 100)
//         plot[y][x] = '#'
//     })

//     console.log(unparse(plot));
// }


solveFrom2 = (inp, locMap) => {
    if (locMap.has(inp.parent) && locMap.has(inp.id)) {
        return true;
    }

    if (!locMap.has(inp.parent) && !locMap.has(inp.id)) {
        return false;
    }

    const [dx, dy] = inp.offset;

    if (locMap.has(inp.parent)) {
        const [xp, yp] = locMap.get(inp.parent);
        locMap.set(inp.id, [xp + dx, yp + dy]);
        return true;
    }

    if (locMap.has(inp.id)) {
        const [xi, yi] = locMap.get(inp.id);
        locMap.set(inp.parent, [xi - dx, yi - dy]);
        return true;
    }
}

solveBetween2 = (inp, locMap) => {
    const [p1, p2] = inp.parents;


    if (locMap.has(p1) && locMap.has(p2) && locMap.has(inp.id)) {
        return true;
    }

    if (!locMap.has(p1) && !locMap.has(p2) && !locMap.has(inp.id)) {
        return false;
    }

    if (locMap.has(p1) && locMap.has(p2)) {

        const [x1, y1] = locMap.get(p1);
        const [x2, y2] = locMap.get(p2);

        const xi = (x1 + x2) / 2
        const yi = (y1 + y2) / 2

        locMap.set(inp.id, [xi, yi]);
        return true;
    }

    if (locMap.has(inp.id) && locMap.has(p2)) {

        const [xi, yi] = locMap.get(inp.id);
        const [x2, y2] = locMap.get(p2);

        const x1 = (2 * xi) - x2;
        const y1 = (2 * yi) - y2;

        locMap.set(p1, [x1, y1]);
        return true;
    }

    if (locMap.has(inp.id) && locMap.has(p1)) {

        const [xi, yi] = locMap.get(inp.id);
        const [x1, y1] = locMap.get(p1);

        const x2 = (2 * xi) - x1;
        const y2 = (2 * yi) - y1;

        locMap.set(p2, [x2, y2]);
        return true;
    }

}


final2 = (inp) => {
    const instructions = parseRows(inp);

    const locationsMap = new Map();

    for (let index = 0; index < instructions.length; index++) {
        instructions.forEach((inst, i) => {
            // console.log('inst', inst)
            if (!inst.handled) {
                switch (inst.type) {
                    case 'at':
                        inst.handled = solveAt(inst, locationsMap);
                        break;
                    case 'from':
                        inst.handled = solveFrom2(inst, locationsMap);
                        break;
                    case 'between':
                        inst.handled = solveBetween2(inst, locationsMap);
                        break;
                    default:
                        console.log('Talking Heads');
                        inst.handled = false;
                        break;
                }
            }
        })
    }

    // WHY DOESN'T THIS HANDLE ALL THE INSTRUCTIONS?
    console.log('instructions', instructions);
    console.log('unhandled', instructions.filter(x => !x.handled));
    console.log('map', locationsMap);
    return locationsMap.get('X');
}