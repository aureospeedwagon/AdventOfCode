smallInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp
};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);

final = inp => {
    const parsed = parseRows(inp);

    count = {};
    parsed.forEach(v => count[v] = count[v] ? count[v] + 1 : 1)

    const sorted = Object.entries(count).sort((a, b) => b[1] - a[1]);

    return mul(sorted.slice(0,3).map(x=>x[0]));
    
}

// final(smallInput);


// part 2

final2 = inp => {
    const parsed = parseRows(inp);

    count = {};
    parsed.forEach(v => count[v] = count[v] ? count[v] + 1 : 1)

    // just swapped the sorting direction here
    const sorted = Object.entries(count).sort((a, b) => a[1] - b[1]);

    return mul(sorted.slice(0,3).map(x=>x[0]));
    
}

final2(smallInput);
