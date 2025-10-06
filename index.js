const express = require('express');
const {pool} = require('pg');
const path = require('path');
const bodyParser = require('body-parser');

//Connect and Create an Express Application
const app = express();
const port = 3000;

//Creating a postgres connection
/*
const pool = new pool({
	user: 'postgres',
	host: 'localhost',
	database: 'shopping',
	password: 'postgres',
	post: 5432,
});
*/

app.use(express.static(path.join('')));

app.use(bodyParser.urlencoded({extended: false}));


//Setup Router handler
app.get('/',(req, res) => {
	res.sendFile(path.join(__dirname,'','index.html'));
});


//Router handler for GET student data
app.get('/students', (req, res) => {
	const query = 'SELECT * FROM student;';

	pool.query(query, (error, result) => {
		if(error) {
			console.error('Error occured:', error);
			res.ststus(500).send('An error occured while retrieving data from the database.');

		} else {
			const students = result.rows;
			res.json(stduents);
		}
	});
});


//Listening to Requests
app.listen(port, () => {
	console.log(`Server listening on port ${port}`);
});