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