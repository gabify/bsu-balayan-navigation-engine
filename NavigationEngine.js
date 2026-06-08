const data = require('./data');

class NavigationEngine {
    constructor() {
        this.nodes = new Map();
        this.edges = new Map();

        this.#initialize(data);
    }

    #initialize(data){
        data.nodes.forEach(node => this.#addNode(node));
        data.edges.forEach(([from, to, distance, steps]) => {
            this.#addEdge(from, to, distance, steps);
        });
    }

    #addNode(node){
        this.nodes.set(node.id, node);
        if(!this.edges.has(node.id)){
            this.edges.set(node.id, []);
        }
    }

    #addEdge(fromNodeId, toNodeId, distance, steps){
        this.edges.get(fromNodeId).push({to: toNodeId, distance, steps});
        this.edges.get(toNodeId).push({to: fromNodeId, distance, steps});
    }

    #getNode(nodeId){
        return {
            id: nodeId, 
            name: this.nodes.get(nodeId).name,
            x: this.nodes.get(nodeId).coords.x, 
            y: this.nodes.get(nodeId).coords.y
        }
    }

    #getNeighbors(nodeId){
        return this.edges.get(nodeId) ?? [];
    }

    #getShortestPathByDistance(startId, endId){
        const dist = new Map();
        const prev = new Map();
        const visited = new Set();

        for(const id of this.nodes.keys()){
            dist.set(id, id === startId ? 0 : Infinity);
            prev.set(id, null);
        }

        while(visited.size < this.nodes.size){
            let current = null;
            let smallest = Infinity;

            for(const[id, d] of dist){
                if(!visited.has(id) && d < smallest){
                    smallest = d;
                    current = id;
                }
            }
            if(!current || current === endId) break;

            visited.add(current)

            for(const {to, distance} of this.#getNeighbors(current)){
                if(visited.has(to)) continue;
                const newCost = dist.get(current) + distance;
                if(newCost < dist.get(to)){
                    dist.set(to, newCost);
                    prev.set(to, current);
                }
            }
        }

        const path = [];
        let current = endId;
        while(current){
            path.unshift(current);
            current = prev.get(current);
        }

        /* return{
            path,
            cost: dist.get(endNodeId),
            dist,
            prev
        } */

        return path;
    }

    #getShortestPathBySteps(startId, endId){
        const dist = new Map();
        const prev = new Map();
        const visited = new Set();

        for(const id of this.nodes.keys()){
            dist.set(id, id === startId ? 0 : Infinity);
            prev.set(id, null);
        }

        while(visited.size < this.nodes.size){
            let current = null;
            let smallest = Infinity;

            for(const[id, d] of dist){
                if(!visited.has(id) && d < smallest){
                    smallest = d;
                    current = id;
                }
            }
            if(!current || current === endId) break;

            visited.add(current)

            for(const {to, steps} of this.#getNeighbors(current)){
                if(visited.has(to)) continue;
                const newCost = dist.get(current) + steps;
                if(newCost < dist.get(to)){
                    dist.set(to, newCost);
                    prev.set(to, current);
                }
            }
        }

        const path = [];
        let current = endId;
        while(current){
            path.unshift(current);
            current = prev.get(current);
        }

        /* return{
            path,
            cost: dist.get(endNodeId),
            dist,
            prev
        } */

        return path;
    }

    #getRoute(startId, endId, by = 'distance'){
        let path;
        const segments = []

        if(by === 'distance') path = this.#getShortestPathByDistance(startId, endId);
        else if(by === 'steps') path = this.#getShortestPathBySteps(startId, endId);
        else throw new Error('Invalid route type');

        for(let i = 0; i < path.length - 1; i++){
            const from = path[i];
            const to = path[i + 1];

            const edge = this.#getNeighbors(from).find(n => n.to === to);
            segments.push({from, to, distance: edge.distance, steps: edge.steps});
        }

        return {path, segments};
    }

    #calculateRouteCost(segments){
        let totalDistance = 0;
        let totalSteps = 0;

        for(const {distance, steps} of segments){
            totalDistance += distance;
            totalSteps += steps;
        }

        return {totalDistance, totalSteps, estimatedTime: Math.ceil(totalSteps / 2)};
    }

    #generatePolyline(path){
        return path.map(nodeId =>{
            const node = this.#getNode(nodeId);

            return {id: nodeId, x: node.x, y: node.y};
        });
    }

    #generateDirections(polyline){
        const directions = [`Starting at ${this.#getNode(polyline[0].id).name} proceed to ${this.#getNode(polyline[1].id).name}`];

        for(let i = 0; i < polyline.length - 2; i++){
            const from = polyline[i];
            const to = polyline[i + 1];
            const next = polyline[i + 2];

            if(!to) break;

            const v1 = {x: to.x - from.x, y: to.y - from.y};
            const v2 = {x: next.x - to.x, y: next.y - to.y};

            const cross = (v1.x * v2.y) - (v1.y * v2.x);
            
            if(cross > 0) directions.push(`Turn left toward ${this.#getNode(polyline[i + 2].id).name}`);
            else if(cross < 0) directions.push(`Turn right toward ${this.#getNode(polyline[i + 2].id).name}`);
            else directions.push(`Proceed to ${this.#getNode(polyline[i + 2].id).name}`);

        }

        directions.push('You have arrived at your destination');
        return directions;
    }

    navigate(startId, endId, by = 'distance'){
        const route = this.#getRoute(startId, endId, by);
        const summary = this.#calculateRouteCost(route.segments);
        const polyline = this.#generatePolyline(route.path);
        const directions = this.#generateDirections(polyline);


        return {
            origin: this.#getNode(startId).name,
            destination: this.#getNode(endId).name,
            segments: route.segments,
            summary,
            polyline,
            directions
        }
    }
}

module.exports = NavigationEngine;
