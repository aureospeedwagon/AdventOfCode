smallInput = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`;

parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    const [id, connectionList] = inp.split(`-`);
    // console.log(id, connectionList)
    const connections = connectionList.split(',');
    return [id, new Set(connections)];
};

unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


prune = inpMap => {

    const prunableIds = []
    // console.log(inpMap);
    inpMap.entries().forEach(entry => {
        // console.log(entry)
        if (entry[1].size < 4) {
            prunableIds.push(entry[0]);
        }
    })
    // console.log('prunables', prunableIds)

    prunableIds.forEach(id => {
        inpMap.delete(id);
    });

    inpMap.entries().forEach(entry => {
        const diff = entry[1].difference(new Set(prunableIds));
        // console.log('diff', diff)
        inpMap.set(entry[0], diff);
    })
}

buildLightMap = inp => {
    const lightMap = new Map();
    inp.forEach(row => {
        const id = row[0];
        const connections = row[1];
        if (lightMap.has(id)) {
            const uni = lightMap.get(id).union(connections);
            lightMap.set(id, uni)
        } else {
            lightMap.set(id, connections)
        }

        connections.forEach(cid => {
            if (lightMap.has(cid)) {
                const uni = lightMap.get(cid).union(new Set([id]));
                lightMap.set(cid, uni)
            } else {
                lightMap.set(cid, new Set([id]))
            }
        })

    })

    return lightMap
}

final = inp => {
    const parsed = parseRows(inp);
    const lightMap = buildLightMap(parsed);

    // console.log(lightMap)
    while (lightMap.size > 1) {
        prune(lightMap);
    }

    return Array.from(lightMap.entries()).filter(x => x[1].size === 2).map(x => x[0])[0];
}

// final(smallInput);

// center = 1245


// part 2 -- manhattan distance from 3 points, only one point should match against the other three



djikstraModified = (inpMap, start, end) => {

    let nodes = [];
    inpMap.entries().forEach(x => {
        const id = x[0];
        const children = Array.from(x[1]);
        // console.log(id,children);
        nodes.push({ loc: id, children })
    });

    // console.log('nodes', JSON.stringify(nodes))
    let distances = new Map();
    let visited = new Set();

    nodes.forEach(node => {
        if (node.loc === start) {
            // console.log('start found')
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
    // console.log('distances', distances);
    return distances[end]
}


plotMap = (lightMap, end, gridsize, topLeft, mirror) => {

    // console.log('lightmap', lightMap)
    const corners = Array.from(lightMap.entries()).filter(x => x[1].size === 2).map(x => x[0]);
    // console.log(corners);

    const edges = Array.from(lightMap.entries()).filter(x => x[1].size === 3).map(x => x[0]);
    // console.log(edges);

    let plot = new Array(gridsize);
    plot.fill([])
    plot = plot.map(x => new Array(gridsize));


    let relevantCoords = {};

    const plotted = new Set();

    for (let y = 0; y < gridsize; y++) {
        for (let x = 0; x < gridsize; x++) {

            if (
                (x === 0 && y === 0)
                || (x === 1 && y === 0)
                || (x === 0 && y === 1)
            ) {
                plot[0][0] = corners[topLeft];
                plotted.add(corners[topLeft])

                if (!mirror) {
                    plot[0][1] = Array.from(lightMap.get(corners[topLeft]))[0];
                    plot[1][0] = Array.from(lightMap.get(corners[topLeft]))[1];

                    plotted.add(Array.from(lightMap.get(corners[topLeft]))[0]);
                    plotted.add(Array.from(lightMap.get(corners[topLeft]))[1]);
                } else {
                    plot[0][1] = Array.from(lightMap.get(corners[topLeft]))[1];
                    plot[1][0] = Array.from(lightMap.get(corners[topLeft]))[0];

                    plotted.add(Array.from(lightMap.get(corners[topLeft]))[1]);
                    plotted.add(Array.from(lightMap.get(corners[topLeft]))[0]);
                }

                continue;
            }

            let above = plot?.[y - 1]?.[x];
            let left = plot?.[y]?.[x - 1];

            let aboveChildren = lightMap.has(above) ? lightMap.get(above) : null;
            let leftChildren = lightMap.has(left) ? lightMap.get(left) : null;
            // console.log('aaaaaaaaa', x, y, above, aboveChildren, left, leftChildren)

            let intersection;
            if (aboveChildren && leftChildren) {
                intersection = aboveChildren.intersection(leftChildren);
            } else if (aboveChildren) {
                intersection = aboveChildren.intersection(new Set([...edges, ...corners]));
            } else if (leftChildren) {
                intersection = leftChildren.intersection(new Set([...edges, ...corners]));
            }

            let diff = intersection.difference(plotted)

            let value = Array.from(diff)[0];
            // console.log('bbbbb', intersection, plotted, diff, value)

            plot[y][x] = value;
            plotted.add(value);

            if (['1', '2', '3', end].includes(value)) {
                relevantCoords[value] = [x, y]
            }



        }
    }

    return [plot, relevantCoords];
}


final2 = (inp, end, coordinates, gridsize) => {
    [[x1, y1], [x2, y2], [x3, y3]] = coordinates;
    const parsed = parseRows(inp);
    const lightMap = buildLightMap(parsed);

    console.log(lightMap)

    const potentialGrid0 = plotMap(lightMap, end, gridsize, 0, false);
    const potentialGrid0m = plotMap(lightMap, end, gridsize, 0, true);
    const potentialGrid1 = plotMap(lightMap, end, gridsize, 1, false);
    const potentialGrid1m = plotMap(lightMap, end, gridsize, 1, true);
    const potentialGrid2 = plotMap(lightMap, end, gridsize, 2, false);
    const potentialGrid2m = plotMap(lightMap, end, gridsize, 2, true);
    const potentialGrid3 = plotMap(lightMap, end, gridsize, 3, false);
    const potentialGrid3m = plotMap(lightMap, end, gridsize, 3, true);

    let coordMaps = [
        potentialGrid0,
        potentialGrid0m,
        potentialGrid1,
        potentialGrid1m,
        potentialGrid2,
        potentialGrid2m,
        potentialGrid3,
        potentialGrid3m,
    ];

    let goodMap;
    let answer;
    coordMaps.forEach(coordMap => {
        [c1x, c1y] = coordMap[1]['1'];
        [c2x, c2y] = coordMap[1]['2'];
        [c3x, c3y] = coordMap[1]['3'];
        [c2026x, c2026y] = coordMap[1][end];
        coordOffsetX = x1 - c1x;
        coordOffsetY = y1 - c1y;

        if (
            c2x + coordOffsetX === x2 && c2y + coordOffsetY === y2
            && c3x + coordOffsetX === x3 && c3y + coordOffsetY === y3
        ) {
            goodMap = coordMap;
            answer = [c2026x + coordOffsetX, c2026y + coordOffsetY];
            // console.log(answer);
        }
    });

    return answer;

    //// I thought this would be smart and there would have only been one possible location
    //// that matched the manhattan distance of 3 separate points, but I got like 14 of them
    //// leaving this here for historical value

    // const d1 = djikstraModified(lightMap, '1', end);
    // const d2 = djikstraModified(lightMap, '2', end);
    // const d3 = djikstraModified(lightMap, '3', end);
    // console.log(d1, d2, d3);


    // const possibleLocations = []
    // // I don't want to actually solve a system of equations
    // for (let x = 0; x < 100; x++) {
    //     for (let y = 0; y < 100; y++) {
    //         A = Math.abs(x1 - x) + Math.abs(y1 - y) === d1;
    //         B = Math.abs(x2 - x) + Math.abs(y2 - y) === d2;
    //         C = Math.abs(x3 - x) + Math.abs(y3 - y) === d3;

    //         if (A && B && C) {
    //             // console.log(x, y)
    //             possibleLocations.push([x, y]);
    //         }
    //     }
    // }

    // console.log('possible', possibleLocations)


}






// final2(smallInput, '7', [[11, 20], [10, 22], [12, 20]], 3)

final2(bigInput, '2026', [[47, 30], [29, 59], [56, 35]], 41)
