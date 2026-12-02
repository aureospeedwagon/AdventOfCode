smallInput0 = `obbvb`;
smallInput1 = `roygbv`;
smallInput2 = `vbgyor`;
smallInput3 = `vvvvvv`;

parseInp = inp => inp.split(``);

unparse = inp => inp.join(``);
sum = inp => inp.reduce((a, c) => a + c);
mul = inp => inp.reduce((a, c) => a * c);

const loopMap = {
    r : 0,
    o : 1,
    y : 2,
    g : 3,
    b : 4,
    v : 5
}


final=inp=> {
    const parsedSteps = parseInp(inp);

    currentPosition = 0;
    distanceTraveled = 0;

    parsedSteps.forEach(step => {
        const newPosition = loopMap[step];

        distanceToNextWaypoint = (loopMap[step] - currentPosition);
        if (distanceToNextWaypoint <= 0){
            distanceToNextWaypoint += 6;
        }
        // console.log(distanceToNextWaypoint);
        currentPosition = newPosition;
        distanceTraveled += distanceToNextWaypoint;

    });

    // console.log('dt', distanceTraveled)
    return distanceTraveled;
}

// final(smallInput0);


/// Part 2

p2SmallInput0 = `rybryb`
p2SmallInput1 = `vrvbvg`
p2SmallInput2 = `groovyyoyo`
p2SmallInput3 = `roygbvroygbvroygbv`

const loopMap2 = {
    r : 6,
    o : 1,
    y : 2,
    g : 3,
    b : 4,
    v : 5
}


final2Sorter=inp=> {
    const parsedSteps = parseInp(inp);
    
    parsedSteps.sort((a,b) => loopMap2[b] - loopMap2[a]);

    const newInstructions =  parsedSteps.join(``);
    console.log('new', newInstructions);
    return newInstructions

}

final2 = inp => final(final2Sorter(inp));

final2(p2SmallInput0);