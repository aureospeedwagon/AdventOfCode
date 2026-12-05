smallInput = `[9] [*9] [/2] [1->9] [oct] [bksp]`;

parseString = inp => inp.split(` `);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);

nullButton = (inp, _A, _B) => inp;
buttonA = (inp, A, _B) => inp * 10 + A;
buttonStar = (inp, A, _B) => inp * A;
buttonSlash = (inp, A, _B) => Math.floor(inp / A);
buttonBackspace = (inp, _A, _B) => Math.floor(inp / 10);
buttonArrow = (inp, A, B) => Number(String(inp).replaceAll(String(A), String(B)));
buttonOct = (inp, _A, _B) => {

    if (inp > 31768 * 8) {
        throwError('big number');
    }
    powersOf8 = [1, 8, 64, 512, 4096, 32768].toReversed();
    newDigits = [0, 0, 0, 0, 0, 0]
    curr = inp;

    powersOf8.forEach((pow, pi) => {
        while (curr >= pow) {
            curr -= pow;
            newDigits[pi] += 1
        }
    })

    return Number(newDigits.join(``));

}

const parseButton = (button) => {
    console.log(button);

    if (button.includes('oct')) {
        return [buttonOct];
    } else if (button.includes('bksp')) {
        return [buttonBackspace];
    } else if (button.includes('*')) {
        const A = Number(button.slice(2, button.length - 1));
        return [buttonStar, A];
    } else if (button.includes('/')) {
        const A = Number(button.slice(2, button.length - 1))
        return [buttonSlash, A];
    } else if (button.includes('->')) {
        const parts = button.split(`->`);
        const A = Number(parts[0].slice(1));
        const B = Number(parts[1].slice(0, parts[1].length - 1));
        return [buttonArrow, A, B];
    } else {
        const A = Number(button.slice(1, button.length - 1))
        return [buttonA, A]
    }

}


output = inpButtons => {
    let curr = 0;
    inpButtons.forEach(b => {
        const f = b[0];
        const A = b[1];
        const B = b[2];
        console.log(curr, f, A, B)
        curr = f(curr, A, B);
    })
    return curr;
}

check = inp => {
    let buttons = parseString(inp).map(ps => parseButton(ps));
    console.log(buttons);
    return output(buttons);
}



final = inp => {
    let buttons = parseString(inp).map(ps => parseButton(ps));
    buttons = [...buttons, [nullButton] ];

    console.log('buttons', buttons)

    const possibleValues = new Set();

    buttons.forEach(b1 => {
        buttons.forEach(b2 => {
            buttons.forEach(b3 => {
                console.log('seq', b1,b2,b3);
                possibleValues.add(output([b1, b2, b3]));
            })
        })
    })

    console.log(Array.from(possibleValues));
    return sum(Array.from(possibleValues));
}

final(smallInput);
