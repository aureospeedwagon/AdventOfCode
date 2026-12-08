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

// final(smallInput);



// part 2

step2 = (inp, i) => {

    let sliceStart = 0;
    let sliceEnd = i;

    let copiedAndReversed = [...inp.slice(sliceStart, sliceEnd)].toReversed().join(``);
    let endBit = inp.slice(1);

    // console.log(copiedAndReversed, endBit)

    let nextInp = endBit + copiedAndReversed;
    let nextI = i + 1;

    return [nextInp, nextI]
}


getN = (n, seedString) => {
    // console.log('nnnnn', n)
    if (n < 0) {
        return [...seedString].at(n)
    }
    if (n === 0) {
        return seedString[0];
    }

    const offset = -1 * (seedString.length);
    const tn = getTriangleNumberIndex(n);
    // console.log(tn);

    if (isTriangleNumber(n)) {
        const tnless = getTriangleNumberByIndex(tn - 1);
        // console.log('N', offset, n, tnless, n + (offset + n - 2 * tnless))
        return getN(n + (offset + n - 2 * tnless), seedString)
    }

    const lowerTn = Math.floor(tn);
    const lowerTnLess = getTriangleNumberByIndex(lowerTn - 1);
    const lowerN = getTriangleNumberByIndex(lowerTn);
    const diff = n - lowerN;

    // console.log(n, lowerN, diff);

    return getN(n + (offset + lowerN - 2 * (lowerTnLess + diff)), seedString);

    // return 'not a triangle'

}

isTriangleNumber = (n) => {
    return !(Math.sqrt(8 * n + 1) % 1)
}

getTriangleNumberIndex = (n) => {
    return (Math.sqrt(8 * n + 1) - 1) / 2
}

getTriangleNumberByIndex = (n) => {
    return n * (n + 1) * .5
}


final2 = inp => {
    const parsed = parseRows(inp);
    parsed.start -= 1; //zero indexing for easier time;
    console.log(parsed);



    parsed.start += 100_000_000_000_000;

    password = []
    for (let i = parsed.start - parsed.seed.length; i <= parsed.start + parsed.len - parsed.seed.length - 1; i++) {
        password.push(getN(i, parsed.seed))
    }

    return password.join(``);


}

final2(smallInput)
