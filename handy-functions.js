smallInput = ``;


parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp.split(``);
};

chunkArray = (arr, l) => {
    let newArr = [...arr]
    let chunks = []
    while (newArr.length > 0) {
        const chunk = newArr.splice(0, l);
        chunks.push(chunk);
    }
    return chunks;
}

padArray = inp => {
    parsed = parseRows(inp)
    padded = parsed.map(x => ['.', ...x, '.'])
    padRow = Array(parsed[0].length + 2)
    padRow.fill('.');
    return [padRow, ...padded, padRow];
};
const unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


gcd = (a, b) => {
    for (let temp = b; b !== 0;) {
        b = a % b;
        a = temp;
        temp = b;
    }
    return a;
}

lcm = (a, b) => {
    const gcdValue = gcd(a, b);
    return (a * b) / gcdValue;
}

mod = (x, mod) => {
    return (x % mod + mod) % mod;
}

memoize = fn => {
    memo = new Map();

    return function (n) {

        if (memo.has(JSON.stringify(n))) {
            return memo.get(JSON.stringify(n));
        }
        result = fn(n);
        memo.set(JSON.stringify(n), result);
        return result;
    }
};

djikstra = (nodesOrig, start, end) => {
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


final = inp => {
    const parsed = parseRows(inp);
    return parsed;
}

final(smallInput);


const north = padded[yi - 1][xi];
const northeast = padded[yi - 1][xi + 1];
const northwest = padded[yi - 1][xi - 1];
const south = padded[yi + 1][xi];
const southEast = padded[yi + 1][xi + 1];
const southWest = padded[yi + 1][xi - 1];
const east = padded[yi][xi + 1];
const west = padded[yi][xi - 1];

const adjacent = [
    north,
    northeast,
    northwest,
    south,
    southEast,
    southWest,
    east,
    west
];