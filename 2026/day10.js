smallInput = `###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`;


parseRegions = inp => inp.split(`\n\n`).map(x => parseRows(x))
parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp.split(``);
};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);

djikstraModified = (nodesOrig, start, end) => {
    let nodes = [...nodesOrig];
    let distances = new Map();
    let visited = new Set();

    nodes.forEach(node => {
        if (node.loc[0] === start[0] && node.loc[1] === start[1]) {
            distances[node.loc] = 0;
            visited.add(node.loc);
        } else {
            distances[node.loc] = Infinity;
        }
    });

    // console.log('ndv', nodes, distances, visited);

    while (nodes.length) {
        // console.log(nodes.length);
        nodes.sort((a, b) => distances[a.loc] - distances[b.loc]);
        let closestNode = nodes.shift();
        if (distances[closestNode.loc] === Infinity) {
            // console.log('broke')
            break;
        }
        visited.add(closestNode.loc);

        // console.log(closestNode)
        for (let child of closestNode.children) {
            // If the neighbor hasn't been visited yet
            if (!visited.has(child)) {
                // Calculate tentative distance to the neighboring node
                let newDistance = distances[closestNode.loc] + 1;

                // If the newly calculated distance is shorter than the previously known distance to this neighbor
                if (newDistance < distances[child]) {
                    // Update the shortest distance to this neighbor
                    distances[child] = newDistance;
                }
            }
        }

    }

    return distances[end]
}



buildNodesAndStuff = region => {

    let nodes = [];
    let startLocs = [];
    let endLocs = [];

    region.forEach((row, yi) => {
        row.forEach((tile, xi) => {

            const north = [xi, yi - 1]
            const south = [xi, yi + 1]
            const east = [xi + 1, yi]
            const west = [xi - 1, yi]



            const childNodesLocs = [north, south, east, west]
                .filter(x => !!region?.[x[1]]?.[x[0]] && region?.[x[1]]?.[x[0]] !== '#')

            if (tile === '.' || tile === '@' || tile === 'S') {
                let node = {
                    loc: [xi, yi],
                    value: tile,
                    children: childNodesLocs
                };
                nodes.push(node);

                if (tile === '@') {
                    startLocs.push([xi, yi]);
                }
                if (tile === 'S') {
                    endLocs.push([xi, yi]);
                }
            }
        })
    })
    return {
        nodes,
        startLocs,
        endLocs
    };
}




final = inp => {
    const regions = parseRegions(inp);
    const stuffs = regions.map(region => buildNodesAndStuff(region));

    ruleSetSizes = stuffs.map(regionStuff => {

        let nodes = regionStuff.nodes;
        let startLocs = regionStuff.startLocs;
        let endLocs = regionStuff.endLocs;

        let instructionSizes = [];

        startLocs.forEach(sl => {
            endLocs.forEach(el=> {
                let instructionSize = djikstraModified(nodes, sl, el)
                instructionSizes.push(instructionSize);
            })
        })

        const validInstructionSizes = instructionSizes.filter(x => x !== Infinity);
        return sum(validInstructionSizes);

    })

    return mul(ruleSetSizes);
}

final(smallInput);
