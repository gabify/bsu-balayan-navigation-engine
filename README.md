# Navigation Engine - BatStateU Balayan Campus

A lightweight navigation system that provides shortest path routing, turn-by-turn directions, and coordinate information for places of interest and checkpoints on the BatStateU Balayan Campus ground floor.

## Features

- **Shortest Path Calculation**: Find the shortest route between two locations using Dijkstra's algorithm
- **Multiple Routing Options**: Route by distance (meters) or by number of steps
- **Turn-by-Turn Directions**: Automatic generation of intuitive directions with turn guidance (left/right/straight)
- **Coordinates & Polylines**: Get coordinate data for all waypoints along the route
- **Route Summary**: Receive total distance, step count, and estimated travel time
- **Place of Interest (POI) Support**: Navigate to specific locations like Guard House, Cashier, Registrar, etc.
- **Junction/Checkpoint Support**: Route through defined checkpoints and junctions for better navigation

## Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Install dependencies (if any):
   ```bash
   npm install
   ```

## Usage

### Basic Example

```javascript
const NavigationEngine = require('./NavigationEngine');
const nav = new NavigationEngine();

// Navigate from Guard House (gh) to Cashier (co) by shortest distance
const result = nav.navigate('gh', 'co', 'distance');

console.log(result);
```

### navigate() Method

**Syntax:**
```javascript
nav.navigate(startId, endId, routeType)
```

**Parameters:**
- `startId` (string): The ID of the starting location
- `endId` (string): The ID of the destination location
- `routeType` (string): Either `'distance'` (default) for shortest distance or `'steps'` for fewest steps

**Returns:** An object containing:
- `origin`: Name of the starting location
- `destination`: Name of the destination location
- `segments`: Array of route segments with distance and step information
- `summary`: Object with `totalDistance`, `totalSteps`, and `estimatedTime` (in minutes)
- `polyline`: Array of coordinate points along the route
- `directions`: Array of turn-by-turn directions

### Example Output

```javascript
{
  origin: 'Guard House',
  destination: 'Cashier',
  segments: [
    { from: 'gh', to: 'c1', distance: 720, steps: 12 },
    // ... more segments
  ],
  summary: {
    totalDistance: 5430,  // in meters
    totalSteps: 85,
    estimatedTime: 43    // in minutes (steps / 2)
  },
  polyline: [
    { id: 'gh', x: 1, y: 1 },
    { id: 'c1', x: 3, y: 1 },
    // ... more coordinates
  ],
  directions: [
    'Starting at Guard House proceed to Checkpoint 1',
    'Turn left toward Front of EEB building',
    // ... more directions
    'You have arrived at your destination'
  ]
}
```

## Available Locations

### Places of Interest (POI)

| ID | Name | Coordinates |
|---|---|---|
| `gh` | Guard House | (1, 1) |
| `cn` | Canteen | (1, 3) |
| `ssc` | Student Service Center | (3, 7) |
| `c2` | Checkpoint 2 | (3, 3) |
| `ocd` | Office of the Campus Director | (5, 3) |
| `c3` | Checkpoint 3 | (7, 3) |
| `eebf` | Front of EEB Building | (7, 1) |
| `c4` | Checkpoint 4 | (9, 3) |
| `c5` | Checkpoint 5 | (9, 6) |
| `ro` | Registrar | (11, 3) |
| `co` | Cashier | (13, 3) |
| `c6` | Checkpoint 6 | (15, 3) |
| `pr` | Parking | (13, 6) |
| `fc` | Facade | (15, 6) |

## Modifying the Data

The campus map data is stored in **data.js**. You can modify locations and routes by editing this file.

### data.js Structure

The file exports two arrays: `nodes` and `edges`.

#### Nodes (Locations)

Add or modify locations in the `nodes` array:

```javascript
const nodes = [
    {id: 'gh', name: 'Guard House', type: 'poi', coords: {x: 1, y: 1}},
    {id: 'c1', name: 'Checkpoint 1', type: 'junction', coords: {x: 3, y: 1}},
    // ... more nodes
];
```

**Node Properties:**
- `id` (string): Unique identifier for the location (used in navigation calls)
- `name` (string): Human-readable name of the location
- `type` (string): Either `'poi'` (place of interest) or `'junction'` (checkpoint/junction)
- `coords` (object): Coordinate object with `x` and `y` properties

#### Edges (Routes/Connections)

Define connections between locations in the `edges` array:

```javascript
const edges = [
    ['gh', 'c1', 720, 12],    // from, to, distance (meters), steps
    ['c1', 'eebf', 1440, 23],
    // ... more edges
];
```

**Edge Properties:**
- `from` (string): Starting location ID
- `to` (string): Destination location ID
- `distance` (number): Distance in meters between the locations
- `steps` (number): Number of steps between the locations

**Note:** Edges are bidirectional—you only need to define each connection once. The navigation engine will automatically add the reverse route.

### Example: Adding a New Location

To add a new location (e.g., a library at coordinates 10, 8):

1. **Add the node** in the `nodes` array:
   ```javascript
   {id: 'lib', name: 'Library', type: 'poi', coords: {x: 10, y: 8}}
   ```

2. **Add connections** in the `edges` array to connect it to nearby locations:
   ```javascript
   ['c5', 'lib', 850, 15],   // Connect Checkpoint 5 to Library
   ['lib', 'ro', 1200, 18],  // Connect Library to Registrar
   ```

### Example: Updating Distances

To update the distance or steps between two locations, find the corresponding edge and modify the values:

```javascript
// Before
['gh', 'c1', 720, 12],

// After (updated distance to 750 meters and 13 steps)
['gh', 'c1', 750, 13],
```

## Running the Navigation Engine

Execute the navigation system using Node.js:

```bash
node main.js
```

This will run the example in **main.js** and output the navigation result for the predefined route.

## Technical Details

- **Algorithm**: Dijkstra's shortest path algorithm
- **Routing Options**: Distance-based or step-count-based pathfinding
- **Direction Generation**: Uses vector cross products to determine turn directions
- **Estimated Time**: Calculated as steps ÷ 2 (assumes 2 steps per minute)

## Future Enhancements

- Support for multiple floors
- Real-time location tracking
- Alternative route suggestions
- Accessibility-focused routing
- Integration with map visualization library

## License

ISC
