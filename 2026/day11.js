smallInput = `acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`;


PLUS = '+';
MINUS = '-'
GREATER_THAN = '>'
LESS_THAN = '<'


parseRows = inp => inp.split(`\n`).map(x => parseRow(x));
parseRow = inp => {
    const [action, condition] = inp.split(` if `);


    const [_0a, _1a, actionValue1, actionType, actionValue2] = action.split(' ');

    let actionValue;
    if (actionType === '+') {
        actionValue = actionValue2
    } else {
        actionValue = actionValue1
    }

    const actionRule = {
        type: actionType,
        value: Number(actionValue)
    }

    let conditionRule;
    if (condition) {
        const [_0c, conditionType, conditionValue] = condition.split(' ');
        conditionRule = {
            type: conditionType,
            value: Number(conditionValue)
        }
    }

    return [actionRule, conditionRule]


};
unparse = inp => inp.map(x => x.join(``)).join(`\n`);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);


applyRule = (acc, rules) => {
    const [actionRule, conditionRule] = rules;

    let conditionPassed = false;
    if (conditionRule) {
        // console.log('checking condition')
        conditionPassed = checkCondition(acc, conditionRule);
    } else {
        // console.log('skipping condition')
        conditionPassed = true;
    }

    if (conditionPassed) {
        // console.log('passed')
        return applyActionRule(acc, actionRule)
    } else {
        return acc;
    }

}

checkCondition = (acc, conditionRule) => {
    if (conditionRule.type === GREATER_THAN) {
        return acc > conditionRule.value;
    } else if (conditionRule.type === LESS_THAN) {
        return acc < conditionRule.value;
    } else {
        throw Error("bad condition - shouldn't have gotten here");
    }
}

applyActionRule = (acc, actionRule) => {
    if (actionRule.type === PLUS) {
        // console.log('adding');
        return acc + actionRule.value;
    } else if (actionRule.type === MINUS) {
        // console.log('subtracting');
        return actionRule.value - acc;
    } else {
        throw Error("bad action - shouldn't have gotten here")
    }
}


final = (inp, acc) => {
    const parsed = parseRows(inp);

    let currentAcc = acc;
    parsed.forEach((rules, ri) => {
        // console.log(rules)
        currentAcc = applyRule(currentAcc, rules);
        // console.log(ri, currentAcc);
    })

    return currentAcc
}

// final(smallInput, 2026);

// part 2 ------------------------------------

unapplyRule = (currentAccs, rules) => {
    const [actionRule, conditionRule] = rules;
    const potentialPreviousValues = currentAccs.map(acc => {


        const ppv = getPotentialPreviousValue(acc, actionRule);
        if (conditionRule) {
            let prevs = [];
            if (applyRule(ppv, rules) !== ppv) {
                prevs.push(ppv);
            }
            if (applyRule(acc, rules) === acc) {
                prevs.push(acc)
            }
            return prevs;
        } else {
            return [ppv]
        }

    });

    // console.log('ppv', potentialPreviousValues)
    return Array.from(new Set(potentialPreviousValues.flat()));
}

getPotentialPreviousValue = (acc, actionRule) => {

    if (actionRule.type === PLUS) {
        // console.log('un-adding');
        return acc - actionRule.value;
    } else if (actionRule.type === MINUS) {
        // console.log('un-subtracting');
        return actionRule.value - acc;
    } else {
        throw Error("bad action - shouldn't have gotten here")
    }
}

// reduceRules = (parsed) => {

//     const compressed = parsed.reduce((acc, currentRule, ri) => {
//         // console.log('acc', acc.map(x => JSON.stringify(x)).join('\n'))
//         const prevRule = acc?.at(-1);

//         let curr = JSON.parse(JSON.stringify(currentRule));

//         if (!prevRule) {
//             acc.push(curr);
//             return acc;
//         }

//         if (curr[1] && !prevRule[1]) {

//             // console.log(JSON.stringify(curr), JSON.stringify(prev));

//             if (prevRule[0]?.type === PLUS && curr[0].type === PLUS) {
//                 // console.log('++')
//                 // curr[0].value += prevRule[0].value
//                 curr[1].value -= prevRule[0].value
//             } else if (prevRule[0]?.type === MINUS && curr[0].type === MINUS) {
//                 // console.log('--')
//                 // curr[0].value = curr[0].value - prevRule[0].value;
//                 // curr[0].type = PLUS;
//                 curr[1].value = prevRule[0].value - curr[1].value;
//                 curr[1].type = curr[1].type === GREATER_THAN ? LESS_THAN : GREATER_THAN;
//             } else if (prevRule[0]?.type === PLUS && curr[0].type === MINUS) {
//                 // console.log('+-')
//                 // curr[0].value = curr[0].value - prevRule[0].value;
//                 // curr[0].type = MINUS;
//                 curr[1].value -= prevRule[0].value
//             } else if (prevRule[0]?.type === MINUS && curr[0].type === PLUS) {
//                 // console.log('-+')
//                 // curr[0].value = curr[0].value + prevRule[0].value;
//                 // curr[0].type = MINUS;
//                 curr[1].value = prevRule[0].value - curr[1].value;
//                 curr[1].type = curr[1].type === GREATER_THAN ? LESS_THAN : GREATER_THAN;
//             }
//             // acc = acc.slice(0, -1);
//             acc.push(curr);
//             return acc;
//         } else {
//             if (!prevRule[1]) {
//                 // console.log('pr', prevRule);
//                 if (prevRule[0]?.type === PLUS && curr[0].type === PLUS) {
//                     // console.log('++')
//                     prevRule[0].value += curr[0].value
//                 } else if (prevRule[0]?.type === MINUS && curr[0].type === MINUS) {
//                     // console.log('--')
//                     prevRule[0].value = curr[0].value - prevRule[0].value;
//                     prevRule[0].type = PLUS;
//                 } else if (prevRule[0]?.type === PLUS && curr[0].type === MINUS) {
//                     // console.log('+-')
//                     prevRule[0].value = curr[0].value - prevRule[0].value;
//                     prevRule[0].type = MINUS;
//                 } else if (prevRule[0]?.type === MINUS && curr[0].type === PLUS) {
//                     // console.log('-+')
//                     prevRule[0].value = curr[0].value + prevRule[0].value;
//                     prevRule[0].type = MINUS;
//                 }

//                 acc = acc.slice(0, -1);
//                 acc.push(prevRule);
//                 return acc;
//             } else {
//                 // console.log('nah')
//                 acc.push(curr)
//             }
//         }

//         return acc;

//     }, [])

//     return compressed;
// }



final2 = (inp, acc) => {
    const parsed = parseRows(inp);
    // let reduced = reduceRules(parsed);
    // console.log('reduced', reduced)

    let currentAccs = [acc];
    parsed.toReversed().forEach((rules, ri) => {
        // console.log(rules)
        currentAccs = unapplyRule(currentAccs, rules);
        console.log(ri, currentAccs);
    })

    return Array.from(new Set(currentAccs))
        .filter(x => final(inp, x) === 2026)
        .toSorted();
}

final2(smallInput, 2026);

