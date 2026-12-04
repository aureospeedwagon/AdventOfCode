smallInput = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

oneRowInput1 = `rgbrgbrgbr`;
oneRowInput2 = `?rv`;
oneRowInput3 = `o??v???y`;
oneRowInput4 = `??bg?v??`;
oneRowInput5 = `??b?????`;
oneRowInput6 = `???`;

parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    return inp.split(``);
};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


colors = ['r', 'o', 'y', 'g', 'b', 'v']


chunkArray = (arr, l) => {
    let newArr = [...arr]
    let chunks = []
    while (newArr.length > 0) {
        const chunk = newArr.splice(0, l);
        chunks.push(chunk);
    }
    return chunks;
}

barcodeSolver = inp => {

    // console.log('-------------------')

    let withQuestionsRemoved = inp.filter(x => x !== '?');

    if (withQuestionsRemoved.length <= 1) {
        return 1;
    }


    for (let i = 1; i < inp.length; i++) {
        let chunks = chunkArray(inp, i);
        // console.log(i, 'chunks', chunks)

        let good = true;
        for (let j = 0; j < i; j++) {
            let elements = chunks.map(chunk => chunk[j] ?? '?').filter(x => x && x !== '?');
            // console.log('e', elements)
            let colorset = new Set(elements);
            // console.log('cs', colorset)
            if (colorset.size > 1) {
                good = false;
            }
        }
        if (good === true) {
            // console.log('ret', i)
            return i;
        }


    }
    return inp.length


}


final = inp => {
    const barcodes = parseRows(inp);
    const vals = barcodes.map(barcodeSolver)
    console.log('vals', vals);
    return sum(vals);
}

// final(smallInput);


// part 2

const smallInputPart2 = `rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`;


removeNewLines = inp => {
    const arr = [...inp]
    const filtered =  arr.filter(x => x !== '\n');
    return filtered;
};

final2 = inp => {
    const barcode = removeNewLines(inp);
    const val = barcodeSolver(barcode);
    return val;
}

final2(smallInputPart2);
