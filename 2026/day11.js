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
        console.log('checking condition')
        conditionPassed = checkCondition(acc, conditionRule);
    } else {
        console.log('skipping condition')
        conditionPassed = true;
    }

    if (conditionPassed) {
        console.log('passed')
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
        console.log('adding');
        return acc + actionRule.value;
    } else if (actionRule.type === MINUS) {
        console.log('subtracting');
        return actionRule.value - acc;
    } else {
        throw Error("bad action - shouldn't have gotten here")
    }
}


final = (inp, acc) => {
    const parsed = parseRows(inp);

    let currentAcc = acc;
    parsed.forEach((rules, ri) => {
        console.log(rules)
        currentAcc = applyRule(currentAcc, rules);
        console.log(ri, currentAcc);
    })

    return currentAcc
}

final(smallInput, 2026);
