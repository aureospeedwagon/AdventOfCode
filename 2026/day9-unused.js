//unused but leaving for historical value


// loopChecker = plot => {

//     if (plot === 'error') {
//         return false;
//     }

//     let currentLoc = [0, 0];
//     let fromDir = 'S';

//     let distanceTraveled = 0;
//     let maxLength = plot.flat().filter(x => x !== '#').length;
//     // let path = [];

//     while (!(currentLoc[0] === 0 && currentLoc[1] === 0) || distanceTraveled == 0) {

//         // console.log('current',currentLoc);
//         let currentTrace = plot[currentLoc[1]][currentLoc[0]];

//         if (!goodTraceOptions.includes(currentTrace)) {
//             return false;
//         }

//         let dirs = traceOutputs[currentTrace].filter(x => x !== fromDir);

//         if (dirs.length > 1) {
//             return false;
//         }

//         let dir = dirs[0]

//         // console.log(plot, currentLoc, currentTrace, fromDir, dir)
//         let nextSteps = {
//             "N": [currentLoc[0], currentLoc[1] - 1],
//             "S": [currentLoc[0], currentLoc[1] + 1],
//             "E": [currentLoc[0] + 1, currentLoc[1]],
//             "W": [currentLoc[0] - 1, currentLoc[1]]
//         }

//         currentLoc = nextSteps[dir];
//         fromDir = opposite(dir);

//         // path.push(currentTrace);
//         distanceTraveled++;

//     }
//     // console.log('path', path);
//     // console.log('distance', distanceTraveled, plot.flat().filter(x => x !== '#'));
//     return distanceTraveled === plot.flat().filter(x => x !== '#').length

// }

// loopChecker = memoize1(loopChecker);


// finishFixingPlot2 = ([plot, xi, yi]) => {
//     // console.log(plot, xi, yi)
//     let trace = plot[yi][xi];

//     let maxY = plot.length - 1;
//     let maxX = plot[0].length -1;

//     let nextX;
//     let nextY;

//     if (xi + 1 > maxX) {
//         nextX = (xi + 1) % maxX;
//         nextY = yi + 1
//     } else {
//         nextX = xi + 1;
//         nextY = yi;
//     }

//     if (yi >= maxY) {
//         return plot;
//     }

//     if (trace === '.') {
//         const north = plot?.[yi - 1]?.[xi];
//         const south = plot?.[yi + 1]?.[xi];
//         const east = plot?.[yi]?.[xi + 1];
//         const west = plot?.[yi]?.[xi - 1];

//         let inputSides = [];
//         let potentialSides = [];
//         let blockedSides = [];


//         if (north === '.') {
//             potentialSides.push('N')
//         }
//         else if (traceOutputs[north]?.includes('S')) {
//             inputSides.push('N')
//         } else {
//             blockedSides.push('N')
//         }

//         if (south === '.') {
//             potentialSides.push('S');
//         }
//         else if (traceOutputs[south]?.includes('N')) {
//             inputSides.push('S')
//         } else {
//             blockedSides.push('S')
//         }

//         if (east === '.') {
//             potentialSides.push('E');
//         }
//         else if (traceOutputs[east]?.includes('W')) {
//             inputSides.push('E')
//         } else {
//             blockedSides.push('E')
//         }

//         if (west === '.') {
//             potentialSides.push('W');
//         } else if (traceOutputs[west]?.includes('E')) {
//             inputSides.push('W')
//         } else {
//             blockedSides.push('W')
//         }




//         let newTrace;
//         if (inputSides.length > 2) {
//             // console.log('too many inputs')
//             return 'error';
//         }
//         if (blockedSides.length > 2) {
//             // console.log('too many blocked')
//             return 'error';
//         }

//         if (inputSides.length === 2) {
//             newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
//             if (newTrace) {
//                 plot[yi][xi] = newTrace;
//                 return finishFixingPlot2([plot, nextX, nextY]);
//             }
//         } else if (blockedSides.length === 2) {
//             const unblockedSides = (new Set(['N', 'S', 'E', 'W'])).difference(new Set(blockedSides));
//             newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(unblockedSides).size === 2)?.[0];
//             if (newTrace) {
//                 plot[yi][xi] = newTrace;
//                 return finishFixingPlot2([plot, nextX, nextY]);
//             }
//         }
//         else if ((inputSides.length + potentialSides.length) === 2) {
//             // console.log('here', inputSides, potentialSides);
//             const sides = new Set([...inputSides, ...potentialSides])
//             newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
//             if (newTrace) {
//                 plot[yi][xi] = newTrace;
//                 return finishFixingPlot2([plot, nextX, nextY]);
//             }
//         } else if ((inputSides.length + potentialSides.length) >= 2) {
//             // console.log('here2', inputSides, potentialSides);
//             let possibleTraces = [];
//             if (inputSides.length === 1) {
//                 possibleTraces = potentialSides.map(ps => [inputSides[0], ps]).map(pt => {
//                     // console.log(pt);
//                     return Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0]
//                 });
//                 // console.log('A1', possibleTraces);
//             } else {
//                 possibleTraces = [];
//                 potentialSides.forEach((ps1, i1) => {
//                     potentialSides.forEach((ps2, i2) => {
//                         let pt = [ps1, ps2];
//                         // console.log(pt);
//                         let thing = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0];
//                         possibleTraces.push(thing)

//                     })
//                 })
//                 // console.log('A2', possibleTraces);
//             }

//             possibleTraces = Array.from(new Set(possibleTraces.filter(x => !!x)))

//             // console.log(possibleTraces);
//             if (!possibleTraces?.length) {
//                 console.log('no possible traces');
//                 return 'error'
//             }


//             let potentialFix;
//             let fixCount;
//             let potentialFixes = possibleTraces.map(pt => {
//                 let newPlot = parseRows(unparse(plot));
//                 newPlot[yi][xi] = pt;
//                 // console.log('pt', pt, xi, yi)
//                 // console.log('newPlot', unparse(newPlot))
//                 fixCount++
//                 return  finishFixingPlot2([newPlot, nextX, nextY]);
//             });

//             // console.log('----')
//             let filteredFixes = potentialFixes.filter(x=> x!=='error' && loopChecker(x));
//             // console.log('fixes', filteredFixes.length);
//             if (filteredFixes.length === 1) {
//                 // console.log('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA')
//                 console.log(filteredFixes[0])
//                 console.log(unparse(filteredFixes[0]))
//                 return filteredFixes[0];
//             }
//             // console.log('----')


//             if (fixCount === 0) {
//                 console.log('no fixes');
//                 return 'error'
//             }


//             if (fixCount > 1) {
//                 console.log(fixCount);
//                 return 'error'
//             }

//         }

//     }

//     return finishFixingPlot2([plot, nextX, nextY]);



// }

// finishFixingPlot2 = memoize2(finishFixingPlot2);


// finishFixingPlot = plot => {

//     let fixedTraces = 0;
//     let potentialFix;


//     plot.forEach((row, yi) => {
//         row.forEach((trace, xi) => {
//             plot[yi][xi] = trace;
//             if (trace === '.') {
//                 const north = plot?.[yi - 1]?.[xi];
//                 const south = plot?.[yi + 1]?.[xi];
//                 const east = plot?.[yi]?.[xi + 1];
//                 const west = plot?.[yi]?.[xi - 1];

//                 let inputSides = [];
//                 let potentialSides = [];
//                 let blockedSides = [];


//                 if (north === '.') {
//                     potentialSides.push('N')
//                 }
//                 else if (traceOutputs[north]?.includes('S')) {
//                     inputSides.push('N')
//                 } else {
//                     blockedSides.push('N')
//                 }

//                 if (south === '.') {
//                     potentialSides.push('S');
//                 }
//                 else if (traceOutputs[south]?.includes('N')) {
//                     inputSides.push('S')
//                 } else {
//                     blockedSides.push('S')
//                 }

//                 if (east === '.') {
//                     potentialSides.push('E');
//                 }
//                 else if (traceOutputs[east]?.includes('W')) {
//                     inputSides.push('E')
//                 } else {
//                     blockedSides.push('E')
//                 }

//                 if (west === '.') {
//                     potentialSides.push('W');
//                 } else if (traceOutputs[west]?.includes('E')) {
//                     inputSides.push('W')
//                 } else {
//                     blockedSides.push('W')
//                 }




//                 let newTrace;
//                 if (inputSides.length > 2) {
//                     // console.log('too many inputs')
//                     return 'error';
//                 }
//                 if (blockedSides.length > 2) {
//                     // console.log('too many blocked')
//                     return 'error';
//                 }

//                 if (inputSides.length === 2) {
//                     newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
//                     if (newTrace) {
//                         plot[yi][xi] = newTrace;
//                         fixedTraces++
//                     }
//                 } else if (blockedSides.length === 2) {
//                     const unblockedSides = (new Set(['N', 'S', 'E', 'W'])).difference(new Set(blockedSides));
//                     newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(unblockedSides).size === 2)?.[0];
//                     if (newTrace) {
//                         plot[yi][xi] = newTrace;
//                         fixedTraces++
//                     }
//                 }
//                 else if ((inputSides.length + potentialSides.length) === 2) {
//                     console.log('here', inputSides, potentialSides);
//                     const sides = new Set([...inputSides, ...potentialSides])
//                     newTrace = Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(inputSides)).size === 2)?.[0];
//                     if (newTrace) {
//                         plot[yi][xi] = newTrace;
//                         fixedTraces++
//                     }
//                 } 
//                 else if ((inputSides.length + potentialSides.length) >= 2) {
//                     // console.log('here2', inputSides, potentialSides);
//                     let possibleTraces;
//                     if (inputSides.length === 1) {
//                         possibleTraces = potentialSides.map(ps => [inputSides[0], ps]).map(pt => {
//                             // console.log(pt);
//                             return Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0]
//                         });
//                         // console.log('A1', possibleTraces);
//                     } else {
//                         possibleTraces = [];
//                         potentialSides.forEach((ps1, i1) => {
//                             potentialSides.forEach((ps2, i2) => {
//                                 if (i2 > i1) {
//                                     let pt = [ps1, ps2]
//                                     // console.log(pt);
//                                     possibleTraces.push(Object.entries(traceOutputs).find(x => (new Set(x[1])).intersection(new Set(pt)).size === 2)?.[0])
//                                 }
//                             })
//                         })
//                         // console.log('A2', possibleTraces);
//                     }

//                     possibleTraces = Array.from(new Set(possibleTraces.filter(x=>!!x)))

//                     if (possibleTraces.length === 0) {
//                         console.log('no possible traces');
//                         return 'error'
//                     }



//                     let fixCount = 0;
//                     possibleTraces.forEach(pt => {
//                         let newPlot = JSON.parse(JSON.stringify(plot));
//                         newPlot[yi][xi] = pt;
//                         let potential = finishFixingPlot(newPlot);
//                         let loopcheck = loopChecker(potential);
//                         if (potential !== 'error' && loopChecker(potential)) {
//                             // console.log('pot', unparse(potential))
//                             plot[yi][xi] = pt;
//                             potentialFix = potential;
//                             fixCount++
//                         }
//                     });

//                     if (fixCount > 1) {
//                         console.log('huh?')
//                         return 'error';
//                     }


//                 } else if ((inputSides.length + potentialSides.length) < 2) {
//                     return 'error';
//                 }

//             }

//         })
//     })

//     if (potentialFix) {
//         // console.log('pot', unparse(potentialFix))
//         return potentialFix;
//     }

//     if (fixedTraces > 0) {
//         return finishFixingPlot(plot);
//     }

//     return plot;
// }

// finishFixingPlot = memoize2(finishFixingPlot);