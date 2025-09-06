//knight-travails.js

//if we assume our board is an 8x8 grid, where x = 8 and y = 8 
// the knight can potentially move in the following ways
//given x and y [x,y] are current position. Movement in the x direction can be positive (right) or negative (left);similarly, movement in the y direction can be positive (up), or negative (down), both x and y start at 0 and end at 7 (0..7)
// Therefore a new position can be
//
// [x+2, y+1], [x+2, y-1],
// [x+1, y+2], [x+1, y-2 ],
// [x-1, y+2], [x-1, y-2],
// [x-2, y+1], [x-2, y-1]
// as long as:
// these moves do not result in x or y < 0 or x or y > 7

//each square on the board could also be indicated by an integrer between 0..63 using the formula position = (x*8) + y;

//so to build the adjaceny list we can start at each position and try all 8 moves  - so we will have a list with 64 positions (0..63) - each will contain and array of 'reachable' positions from that starting point
//build an graph for a n*n board
function buildKnightGraph(n){
  const graph = {};

  const moves = [
    [2, 1], [2, -1],
    [1, 2], [1, -2],
    [-1, 2], [-1, -2],
    [-2, 1], [-2, -1]];

  //initialiize the list
  for (let row=0; row < n; row++){
    for (let col=0; col< n; col++){
      const node = row * 8 + col;
      graph[node] = [];
      //check moves
      for(const [deltaRow, deltaCol] of moves){
        const newRow = row + deltaRow;
        const newCol = col + deltaCol;
        //legal move - ie still on board?
        if( newRow >= 0 && newRow < n && newCol >= 0 && newCol < n){
          const neighbor = newRow * n + newCol;
          graph[node].push(neighbor);
        }

      }
    }
  }
  return graph;
}
//breadth first search is supposed to be best for this problem
//function takes in a graph and returns the path 
//if no target is set, it returns null ppath 
function knightMoves(graph, startNode, targetNode){
  //use an array for our queue and init with the start node
  const queue = [startNode];
  //now we will track which nodes we have visited
  const visited = new Set([startNode]);
  //now create a way to backtrack
  const parentMap = {};

  //process teh queue
  while(queue.length > 0){
  //deque a node
    currentNode = queue.shift();

    if (targetNode !== null && currentNode === targetNode){
      return reconstructPath(parentMap, startNode, targetNode);
    }
    // get neighbors of current node from teh graph or empty array
    const neighbors = graph[currentNode] || [];
    //loop thru the neighbors
    for (const neighbor of neighbors){
      if(!visited.has(neighbor)){
        // if this has not been visited mark it as visited
        visited.add(neighbor);
        //add to the queue for future 
        queue.push(neighbor);
        //update teh parent map so we know how we got to this neighbor
        parentMap[neighbor] = currentNode;
      }
    }
  }
  if (targetNode !== null){
    return null; //no path found
  }
}
function reconstructPath(parentMap, startNode, targetNode){
  const path = [targetNode];
  let currentNode = targetNode;

  //work backwards
  while(currentNode !== startNode){
    currentNode = parentMap[currentNode];
    path.unshift(currentNode);
  }
  
  return path;
}
//translate teh path as node numbers to grid x,y coordinates
function pathToXY(path, n){
  const xyPath = [];
  path.forEach((nodePosition) => {
    
    let x = Math.floor(nodePosition/n);
    let y = nodePosition%n;
    str = `[${x}, ${y}]`;
    console.log("[",x,  ",[", y, "]");
    xyPath.push(str);
  });
  return xyPath;
}
///////////////////////////////////////////
testGraph = buildKnightGraph(8);

console.log("adjacencyList:", testGraph);
console.log("BFS no target :", breadthFirstSearch(testGraph, 0));
console.log("BFS 27..35 :", breadthFirstSearch(testGraph, 27, 35));
console.log(pathToXY(breadthFirstSearch(testGraph, 27, 35), 8))
//breadthFirstSearch(testGraph, 0);