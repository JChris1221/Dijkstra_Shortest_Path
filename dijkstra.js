window.onload = function()
{
	var inputs = new Array();
	var path = new Array();

	//textboxes
	var textbox_array = new Array();
	var error1 = document.getElementById('first_line');
	var error2 = document.getElementById('second_line');


	var table_rows = document.getElementById('input_table').children[0].children;
	var destination = document.getElementById('end_input');
	var starting_point = document.getElementById('start_input');

	var button_array = new Array();
	

	//For UI Purposes
	var labels_array1 = new Array();
	var labels_array2 = new Array();
	
	//Get Textboxes
	for (var i = 0; i < (table_rows.length)-1; i++)
	{
		textbox_array[i] = table_rows[i].children[1].children[0];
	}

	//Get Labels1
	for(var i = 0; i < (table_rows.length)-1; i++)
	{
		labels_array1[i] = table_rows[i].children[2];
	}
	//Get Labels2
	labels_array2[0] = document.getElementById('a');
	labels_array2[1] = document.getElementById('b');
	labels_array2[2] = document.getElementById('c');
	labels_array2[3] = document.getElementById('d');
	labels_array2[4] = document.getElementById('e');
	labels_array2[5] = document.getElementById('f');
	labels_array2[6] = document.getElementById('g');
	labels_array2[7] = document.getElementById('h');

	//Get Vertices
	button_array[0] = document.getElementById('zero');
	button_array[1] = document.getElementById('one');
	button_array[2] = document.getElementById('two');
	button_array[3] = document.getElementById('three');
	button_array[4] = document.getElementById('four');
	button_array[5] = document.getElementById('five');


	//Buttons
	var save_button = document.getElementById('save_button'),
		edit_button = document.getElementById('edit_button'),
		calc_button = document.getElementById('calc_button'),
		new_button = document.getElementById('new_button');


	second_line.innerHTML = 'Input Distances:';
	//Disable Buttons
	for (var x = 0; x<6; x++)
	{
		button_array[x].disabled = true;
		button_array[x].className += ' disabled';
	}

	//Finalize Inputs
	save_button.addEventListener('click', function()
	{

		
		console.log(textbox_array);
		//Check Textboxes
		if((HasBlankInputs(textbox_array)))
		{
			first_line.innerHTML = 'Fill Empty Fields';
			console.log('Blank Inputs');
		}
		else if(HasInvalidChar(textbox_array))
		{
			first_line.innerHTML = 'There are some invalid inputs';
		}
		else 
		{
			first_line.innerHTML = 'Click a vertex to';
			second_line.innerHTML = 'select starting point';
			save_button.style.display = 'none';
			edit_button.style.display = 'inline-block';
			
	
			//copy textbox values to inputs array
			for(var x = 0; x<8; x++)
			{
				inputs[x] = parseInt(textbox_array[x].value);
				ToggleTextBox(textbox_array[x], false);
			}
			UpdateLabels(labels_array2, inputs);
			for (var x = 0; x<6; x++)
			{
				button_array[x].removeAttribute('disabled');
				button_array[x].className = 'vertex';
				button_array[x].style.cursor = 'pointer';
			}

			console.log(inputs);

		}
		

	});
	//Edit Inputs
	edit_button.addEventListener('click', function()
	{
		save_button.style.display = 'inline-block';
		edit_button.style.display = 'none';
		calc_button.style.display = 'none';
		
		first_line.innerHTML = '&nbsp';
		second_line.innerHTML = '&nbsp';

		//Disable Buttons
		for (var x = 0; x<6; x++)
		{
			button_array[x].disabled = true;
			button_array[x].className = 'vertex disabled';
		}
		destination.value = null;
		starting_point.value = null;

		//Enable Textbox
		for(var x = 0; x<8; x++)
		{
			ToggleTextBox(textbox_array[x], true);
		}
	});

	
	//Assign Onclick functions for vertex buttons
	for (var x = 0; x<6; x++)
	{
		button_array[x].onclick = function()
		{
			if(starting_point.value == '' || starting_point.value == null)
			{
				starting_point.value = this.value;
				this.className = 'vertex disabled start';
				this.disabled = true;
				first_line.innerHTML = 'Click another to ';
				second_line.innerHTML = 'select destination';
			}
			else
			{
				destination.value = this.value;
				this.className = 'vertex disabled finish';
				for (var x=0; x<button_array.length; x++)
				{
					button_array[x].disabled = true;
					button_array[x].style.cursor = 'default';
				}
				first_line.innerHTML = "Press 'Calculate' to";	
				second_line.innerHTML = 'find shortest path';
				calc_button.style.display = 'inline-block';
			}
		};
	}
	new_button.addEventListener('click', function()
	{
		window.location.reload();
	});

	//Execute Dijkstra's Algorithm
	calc_button.addEventListener('click', function()
	{
		if (starting_point.value != '' || starting_point.value != null || destination.value != null || destination.value != '')
		{
			path = DijkstraAlgorithm(inputs, parseInt(starting_point.value), parseInt(destination.value));
			string = TranslateToLetters(path.path_array);
			first_line.innerHTML = string;
			second_line.innerHTML = 'Total Weight = ' + path.weight;
			new_button.style.display = 'inline-block';
			calc_button.style.display = 'none';
		}
	});


};
function DijkstraAlgorithm(inputs, start, end)
{
	var Path;

	table = GenerateTable(inputs, start);
	Path = GetPath(table, start, end);
	
	console.log(Path.weight);
	return {
		path_array:Path.path_array,
		weight:Path.weight
	};
}

function GenerateTable(inputs, start)
{
	//0 letter
	//1 weight
	//2 previous route
	//3 is visited

	//Path weights
	var a = inputs[0],
		b = inputs[1],
		c = inputs[2],
		d = inputs[3],
		e = inputs[4],
		f = inputs[5],
		g = inputs[6],
		h = inputs[7];

	//matrix of distances between vertices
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
		+----------------------+----------------+----------------+----------------+
		| Vertex = array index | Weight         | Previous Route | Is Visited     |
		+----------------------+----------------+----------------+----------------+
	*/

	var table = [
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false],
					[null, null, false]
	];

	var current = start;
	table[start][0] = 0;
	table[start][1] = start;

	//while there are vertices unvisited
	while (IsUnvisited(table))
	{
		table[current][2] = true;
		
		//Scan the table
		for(var x = 0; x<6; x++)
		{
			//if it is not the current vertex
			if (x != start)
			{
				//if adjacent
				if(IsAdjacent(current, x))
				{
					//if visited
					if (table[x][2] == false)
					{
						//get distance between two vertices
						distance = distance_matrix[current][x] + table[current][0];
						//console.log("Distance: " + distance);

						//assign if null or lesser than the current value
						if (table[x][0] == null || distance < table[x][0])
						{
							//update the table
							table[x][0] = distance;
							table[x][1] = current;
						}
					}
				}
			}
		}

		current = GetNextVertex(table);
	}

	return table;
}

//Check Adjacency
function IsAdjacent(current, next)
{
	//matrix of adjacent vertices
	var adjacency_matrix = [
		[0, 1, 1, 1, 0, 0],
		[1, 0, 0, 0, 0, 1],
		[1, 0, 0, 1, 1, 1],
		[1, 0, 1, 0, 0, 0],
		[0, 0, 1, 0, 0, 1],
		[0, 1, 1, 0, 1, 0]
	];

	return adjacency_matrix[current][next];
}

//Get the next vertex in dijkstra table
function GetNextVertex(table)
{
	var selectedVertex = null;
	for (var x = 0; x<6; x++)
	{
		if (!table[x][2])
		{
			//Don't count arrays with null values
			if(table[x][0] != null)
			{
				//If nothing is selected
				if (selectedVertex == null)
				{
					
					selectedVertex = x;
				}
				else if (table[selectedVertex][0] > table[x][0] && table[x][0] != null)
				{
					selectedVertex = x;
				}
			}
		}
	}
	return selectedVertex;
}

//Check for unvisited Vertices for dijkstra's algorithm
function IsUnvisited(table)
{
	for (var x = 0; x<6; x++)
	{
		if (table[x][2] == false)
			return true;
	}
	return false;
}

//Check for blank inputs
function HasBlankInputs(array)
{
	for(var x=0; x<array.length; x++)
	{
		if(array[x].value == '')
		{
			return true;
		}
	}
	return false;
}

//Enable and disable textbox (FOR UI)
function ToggleTextBox(textbox, bool)
{
	if(bool)
	{
		textbox.removeAttribute('readonly');
		textbox.className = 'my-textbox';	
	}
	else
	{
		textbox.readOnly = 'true';
		textbox.className = 'disabled-textbox';
	}
}

//
function GetPath(table, start, destination)
{
	console.log(table);
	var current = destination;
	var path = new Array();
	var distance = table[destination][0];

	for (var x = 0; current!=start; x++)  
	{
		path[x] = current;
		current = table[current][1];
	}

	path[x] = current;
	return{
		path_array: path.reverse(),
		weight:distance
	};
}




function TranslateToLetters(path)
{
	var string = 'Shortest Path: ';
	for (var x = 0; x<path.length; x++)
	{
		switch (path[x])
		{
			case 0:
				string += 'B ';
				break;

			case 1:
				string += 'A ';
				break;

			case 2:
				string += 'C ';
				break;

			case 3:
				string += 'E ';
				break;

			case 4:
				string += 'F ';
				break;

			case 5:
				string += 'D ';
				break;

			default:
				break;
		}
	}
	return string;
}
function HasInvalidChar(array)
{
	for(var x=0; x<array.length;x++)
	{
		if(isNaN(array[x].value))
		{
			return true;
		}
	}
	return false;
}

function UpdateLabels(array, numbers)
{
	array[0].innerHTML = 'a:' + numbers[0];
	array[1].innerHTML = 'b:' + numbers[1];
	array[2].innerHTML = 'c:' + numbers[2];
	array[3].innerHTML = 'd:' + numbers[3];
	array[4].innerHTML = 'e:' + numbers[4];
	array[5].innerHTML = 'f:' + numbers[5];
	array[6].innerHTML = 'g:' + numbers[6];
	array[7].innerHTML = 'h:' + numbers[7];
}