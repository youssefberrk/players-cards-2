import React, { useState } from "react";
import Player from "./Player";
import playerData from "./players";
import { Button, Card, Col, Container, Row, Form } from "react-bootstrap";
// Import inside the PlayerList.js, the Player component and the players’ data from players.js

// ·        Display all players inside the PlayerList.js, by mapping through all the elements in the array of players (check the .map function)

// ·        While mapping through the players pass in the props to the Player component (Search for the spread operator if you would like to use it)

// ·        Don’t forget to define default props for each attribute (Feel free to define any default props)

// ·        Use some inline styling for the Player component.

// ·        Import the PlayerList.js into the App.js (root component), and render the PlayerList.
const PlayersList = () => {
	const [players, setPlayers] = useState(playerData);
	const [name, setName] = useState("");
	const [team, setTeam] = useState("");
	const [nationality, setNationality] = useState("");
	const [jersyNumber, setJersyNumber] = useState("");
	const [age, setAge] = useState("");
	const [image, setImage] = useState("");
	const [validated, setValidated] = useState(false);

	const handleSubmit = (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		if (form.checkValidity() === false) {
			event.stopPropagation();
			setValidated(true);
		} else {
			const newPlayer = {
				name,
				team,
				nationality,
				jersyNumber: Number(jersyNumber),
				age: Number(age),
				image,
			};

			setPlayers([...players, newPlayer]);

			setName("");
			setTeam("");
			setNationality("");
			setJersyNumber("");
			setAge("");
			setImage("");
			setValidated(false);
		}
	};

	return (
		<Container>
			<Row className="m-4 g-3">
				{players.map((player, index) => (
					<Col key={index}>
						<Player {...player} />
					</Col>
				))}
			</Row>
			<Row>
				<Card className="m-4 p-0">
					<Card.Header className="m-0">Add Player</Card.Header>
					<Card.Body>
						<Form noValidate validated={validated} onSubmit={handleSubmit}>
							<Row className="mb-3">
								<Form.Group as={Col} md="4">
									<Form.Label>Player Name :</Form.Label>
									<Form.Control
										type="text"
										placeholder="player name ..."
										value={name}
										onChange={(e) => setName(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
								<Form.Group as={Col} md="4">
									<Form.Label>Team :</Form.Label>
									<Form.Control
										type="text"
										placeholder="player Team ..."
										value={team}
										onChange={(e) => setTeam(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
								<Form.Group as={Col} md="4">
									<Form.Label>nationality :</Form.Label>
									<Form.Control
										type="text"
										placeholder="player Nationality ..."
										value={nationality}
										onChange={(e) => setNationality(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
							</Row>
							<Row className="mb-3">
								<Form.Group as={Col} md="4">
									<Form.Label>jersy Number :</Form.Label>
									<Form.Control
										type="number"
										placeholder="player jersy ..."
										value={jersyNumber}
										onChange={(e) => setJersyNumber(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
								<Form.Group as={Col} md="4">
									<Form.Label>Age :</Form.Label>
									<Form.Control
										type="text"
										placeholder="player Age ..."
										value={age}
										onChange={(e) => setAge(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
								<Form.Group as={Col} md="4">
									<Form.Label>Image :</Form.Label>
									<Form.Control
										type="text"
										placeholder="player Image ..."
										value={image}
										onChange={(e) => setImage(e.target.value)}
										required
									/>
									<Form.Control.Feedback>Nice Choice</Form.Control.Feedback>
								</Form.Group>
							</Row>
							<Button type="submit">+ Add Player</Button>
						</Form>
					</Card.Body>
				</Card>
			</Row>
		</Container>
	);
};

export default PlayersList;
