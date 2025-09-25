import React from "react";
import { Card, Image } from "react-bootstrap";
//      The Player component must render a react-bootstrap card. The card will display all attributes for each player defined in the players.js.

// ·        De-structure all the attributes for the Player component.

const Player = ({ name, age, team, nationality, image, jersyNumber }) => {
	return (
		<Card>
			<Image src={image} />
			<Card.Header>{name} </Card.Header>
			<Card.Body>
				<Card.Text>{age}</Card.Text>
				<Card.Text>{team}</Card.Text>
				<Card.Text>{jersyNumber}</Card.Text>
			</Card.Body>
			<Card.Footer>{nationality}</Card.Footer>
		</Card>
	);
};

export default Player;
