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


// octal conversion is built into JS. Number.toString() takes in a radix
// I knew something like this existed but I couldn't remember when I was doing this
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
        // console.log(curr, f, A, B)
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
    buttons = [...buttons, [nullButton]];

    console.log('buttons', buttons)

    const possibleValues = new Set();

    buttons.forEach(b1 => {
        buttons.forEach(b2 => {
            buttons.forEach(b3 => {
                console.log('seq', b1, b2, b3);
                possibleValues.add(output([b1, b2, b3]));
            })
        })
    })

    console.log(Array.from(possibleValues));
    return sum(Array.from(possibleValues));
}

// final(smallInput);


// part 2, probably recursive solution



// defintely could have wrapped these in some kinda potential output fucntion, but didn't feel like it.
buttonA2 = (inp, A, _B) => {

    const potentialOutput = inp * 10 + A;
    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput
};

buttonStar2 = (inp, A, _B) => {
    const potentialOutput = inp * A
    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput
};

buttonSlash2 = (inp, A, _B) => {
    const potentialOutput = Math.floor(inp / A)
    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput
};

buttonBackspace2 = (inp, _A, _B) => {
    const potentialOutput = Math.floor(inp / 10)
    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput
};

buttonArrow2 = (inp, A, B) => {
    const potentialOutput = Number(String(inp).replaceAll(String(A), String(B)))
    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput
};

buttonOct2 = (inp, _A, _B) => {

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

    const potentialOutput = Number(newDigits.join(``));

    if (potentialOutput > 9999) {
        return inp;
    }
    return potentialOutput

}

const parseButton2 = (button) => {
    console.log(button);

    if (button.includes('oct')) {
        return [buttonOct2];
    } else if (button.includes('bksp')) {
        return [buttonBackspace2];
    } else if (button.includes('*')) {
        const A = Number(button.slice(2, button.length - 1));
        return [buttonStar2, A];
    } else if (button.includes('/')) {
        const A = Number(button.slice(2, button.length - 1))
        return [buttonSlash2, A];
    } else if (button.includes('->')) {
        const parts = button.split(`->`);
        const A = Number(parts[0].slice(1));
        const B = Number(parts[1].slice(0, parts[1].length - 1));
        return [buttonArrow2, A, B];
    } else {
        const A = Number(button.slice(1, button.length - 1))
        return [buttonA2, A]
    }

}


check2 = inp => {
    let buttons = parseString(inp).map(ps => parseButton2(ps));
    return output(buttons);
}

memorySet = new Set([0]);


recursor = (curr, buttons) => {
    buttons.forEach(b => {
        const f = b[0];
        const A = b[1];
        const B = b[2];
        const next = f(curr, A, B);
        if (memorySet.has(next)) {
            // console.log('has')
            return;
        } else {
            memorySet.add(next);
            // console.log('next', next);
            return recursor(next, buttons)
        }
    })
}


final2 = inp => {
    let buttons = parseString(inp).map(ps => parseButton2(ps));
    buttons = [...buttons, [nullButton]];
    console.log('buttons', buttons)
    recursor(0, buttons);

    console.log(Array.from(memorySet));
    return sum(Array.from(memorySet));
}

final2(smallInput);