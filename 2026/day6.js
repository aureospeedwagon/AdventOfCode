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


prune=inpMap=> {

    const prunableIds = []
    console.log(inpMap);
    inpMap.entries().forEach(entry => {
        console.log(entry)
        if (entry[1].size < 4) {
            prunableIds.push(entry[0]);
        }
    })
    console.log('prunables', prunableIds)

    prunableIds.forEach(id => {
        inpMap.delete(id);
    });

    inpMap.entries().forEach(entry => {
        const diff = entry[1].difference(new Set(prunableIds));
        console.log('diff', diff)
        inpMap.set(entry[0], diff);
    })
}



final = inp => {
    const parsed = parseRows(inp);

    const lightMap = new Map();
    parsed.forEach(row => {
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

    console.log(lightMap)
    while (lightMap.size > 1) {
        prune(lightMap);
    }

    return lightMap;
}

final(smallInput);


// part 2