//Dijkstras Algorithm
/*Vertices and their Adjacent
	
	A = B, D
	B = A, C, E
	C = B, D, E, F
	D = A, c, F
	E = B, C
	F = C, D
*/

function DijkstraShortestPath(StartVertex)
{
	//0 letter
	//1 weight
	//2 previous route
	//3 is visited

	//Path weights
	var a,b,c,d,e,f,g,h;

	// put in a matrix
	var distance_matrix =[
		[0, a, b, c, null, null],
		[a, 0, null, null, null, h],
		[b, null, 0, d, e, g],
		[c, null, d, 0, null, null],
		[null, null, e, null, 0, f],
		[null, h, g, null, f, 0]
	];

	/*
		Table:
		+----------------+----------------+----------------+----------------+
		| Vertex = index | Weight         | Previous Route | Is Visited     |
		+----------------+----------------+----------------+----------------+
	*/

	var table = [
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false]
	];

	//replace testVertex with StartVertex after
	testVertex = 0;

	var current = testVertex;
	table[testVertex][0] = 0;
	table

	//while all vertices are unvisited
	while (Unvisited(table))
	{
		//Update the table
		for(var x = 0; x<5; x++)
		{
			//Check if it is not the current vertex
			if (x != testVertex)
			{
				//Check if adjacent
				if(IsAdjacent(current, x))
				{
					//get distance between two vertices
					distance = distance_matrix[current,x] + table[current][0];

					//check if visited
					if (table[x][2] == false)
					{
						//assign if null or lesser than the current value
						if (table[x][0] == null || distance < table[x][0])
						{
							table[x][0] = distance;
							table[x][1] = current;
							table[x][2] = true;
						}
					}
				}
			}
		}
		//get next path
		current = GetNextPath(current);
	}


	return table;
}

function IsAdjacent(current, next)
{
	var adjacency_matrix = [
		[0, 1, 1, 1, 0, 0],
		[1, 0, 0, 0, 0, 1],
		[1, 0, 0, 1, 1, 1],
		[1, 0, 1, 0, 0, 0],
		[0, 0, 1, 0, 0, 1],
		[0, 1, 1, 0, 1, 0]
	];

	return adjacency_matrix[current][next];
	// switch (current)
	// {
	// 	case 0:
	// 		if (next == 1 || next == 2 || next == 3)
	// 			return true;
	// 		else
	// 			return false;
	// 		break;
	// 	case 1:
	// 		if (next == 0 || next == 5)
	// 			return true;
	// 		else
	// 			return false;
	// 		break;
	// 	case 2:
	// 		if (next == 0 || next == 3 || next == 4 || next == 5)
	// 			return true;
	// 		else
	// 			return false;
	// 	case 3:
	// 		if (next == 0 || next == 2)
	// 			return true;
	// 		else 
	// 			return false;
	// 	case 4:
	// 		if (next == 2 || next == 5)
	// 			return true;
	// 		else 
	// 			return false;
	// 	case 5:
	// 		if (next == 1 next == 2 || next == 4)
	// 			return true;
	// 		else 
	// 			return false;

	// 	default:
	// 		return false;
	// 		break;
	// }
}

function GetNextPath(current)
{
	var nextPath = null;
	for (var x = 0; x<5; x++)
	{
		if (IsAdjacent(current, x))
		{
			if (table[x][2] == false)
			{
				if (table[nextpath][0] < table[x][0] || nextPath == null)
					nextpath = x;
			}
		}
	}
	return nextPath;
}

function Unvisited(table)
{
	for (var x = 0; x<5; x++)
	{
		if (table[x][2] == false)
			return false;
	}
	return true;
}

function GetDistance(current, next, distance_matrix)
{
	return distance_matrix[current][next];

	// if ((current == 0 && next == 1) || (current == 1 && next == 0))
	// 	return arrDistance[0];

	// else if ((current == 0 && next == 2) || (current == 2 && next == 0))
	// 	return arrDistance[1];

	// else if ((current == 0 && next == 3) || (current == 3 && next == 0))
	// 	return arrDistance[2];

	// else if ((current == 3 && next == 2) || (current == 2 && next == 3))
	// 	return arrDistance[3];

	// else if ((current == 2 && next == 4) || (current == 4 && next == 2))
	// 	return arrDistance[4];

	// else if ((current == 4 && next == 5) || (current == 5 && next == 4))
	// 	return arrDistance[5];

	// else if ((current == 2 && next == 5) || (current == 5 && next == 2))
	// 	return arrDistance[6];

	// else if ((current == 1 && next == 5) || (current == 5 && next == 1))
	// 	return arrDistance[7];

}