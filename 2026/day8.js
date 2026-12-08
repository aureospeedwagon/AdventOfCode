smallInput = `Seed: abcde
Password start: 60
Password length: 8`;

parseRows = inp => {
    const parts = {}
    const rows = inp.split(`\n`).map(x => x.split(': '));

    parts.seed = rows[0][1];
    parts.start = Number(rows[1][1]);
    parts.len = Number(rows[2][1]);
    return parts;
};

unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


step = (inp, i) => {
    let A = inp.slice(i - 1, 2 * i - 1);
    let B = [...A].toReversed().join(``);
    return inp + B;
}

final = inp => {
    const parsed = parseRows(inp);
    console.log(parsed);

    let current = parsed.seed;
    let i = 1;
    // add 10 (random number) to avoid off by 1 errors
    while (current.length < (parsed.start + parsed.len + 10)) {
        current = step(current, i++)
    }

    return current.slice(parsed.start - 1, parsed.start - 1 + parsed.len);

}

final(smallInput);
