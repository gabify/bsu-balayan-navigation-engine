const nodes = [
    {id: 'gh', name: 'Guard House', type: 'poi', coords: {x: 1, y: 1}},
    {id: 'ssc', name: 'Student Service Center', type: 'poi', coords: {x: 3, y: 7}},
    {id: 'ocd', name: 'office of the Campus Director', type: 'poi', coords: {x: 5, y: 3}},
    {id: 'eebf', name: 'Front of EEB building', type: 'poi', coords: {x: 7, y: 1}},
    {id: 'ro', name: 'Registrar', type: 'poi', coords: {x: 11, y: 3}},
    {id: 'co', name: 'Cashier', type: 'poi', coords: {x: 13, y: 3}},
    {id: 'pr', name: 'Parking', type: 'poi', coords: {x: 13, y: 6}},
    {id: 'fc', name: 'Facade', type: 'poi', coords: {x: 15, y: 6}},
    {id: 'cn', name: 'Canteen', type: 'poi', coords: {x: 1, y: 3}},
    {id: 'c1', name: 'Checkpoint 1', type: 'junction', coords: {x: 3, y: 1}},
    {id: 'c2', name: 'Checkpoint 2', type: 'junction', coords: {x: 3, y: 3}},
    {id: 'c3', name: 'Checkpoint 3', type: 'junction', coords: {x: 7, y: 3}},
    {id: 'c4', name: 'Checkpoint 4', type: 'junction', coords: {x: 9, y: 3}},
    {id: 'c5', name: 'Checkpoint 5', type: 'junction', coords: {x: 9, y: 6}},
    {id: 'c6', name: 'Checkpoint 6', type: 'junction', coords: {x: 15, y: 3}},

]

const edges = [
    ['gh', 'c1', 720, 12],
    ['gh', 'cn', 560, 9],
    ['c1', 'eebf', 1440, 23],
    ['c2', 'c1', 930, 16],
    ['c2', 'cn', 623, 9],
    ['c2', 'ssc', 700, 15],
    ['c2', 'ocd', 500, 12],
    ['eebf', 'c3', 600, 11],
    ['c3', 'ocd', 1250, 20],
    ['c3', 'c4', 1250, 20],
    ['c4', 'c5', 1220, 22],
    ['c4', 'ro', 850, 13],
    ['ro', 'co', 640, 6],
    ['co', 'c6', 1540, 40],
    ['fc', 'c6', 1440, 22],
    ['fc', 'pr', 565, 11],
    ['pr', 'c5', 600, 10]
];

module.exports = {
    nodes,
    edges
};
