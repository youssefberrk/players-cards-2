const players = [
	{
		name: "Joshua Kimmich",
		team: " Bayern München",
		nationality: "Germany",
		jersyNumber: 6,
		age: 6,
		image: "https://fifastatic.fifaindex.com/FIFA24/players/212622.png",
	},
	{
		name: "Orkun Kökçü",
		team: "Benfica",
		nationality: "Turkey",
		jersyNumber: 10,
		age: 23,
		image: "https://fifastatic.fifaindex.com/FIFA24/players/243245.png",
	},
	{
		name: "Rodrigo Zalazar",
		team: "Braga",
		nationality: "Uruguay",
		jersyNumber: 16,
		age: 25,
		image: "https://fifastatic.fifaindex.com/FIFA24/players/251377.png",
	},
	{
		name: "Jonás Acevedo",
		team: " Huracán",
		nationality: "Argentina",
		jersyNumber: 30,
		age: 27,
		image: "https://fifastatic.fifaindex.com/FIFA24/players/237993.png",
	},
];

players.defaultProps = {
	name: "player",
	team: "Unknown",
	nationality: "fifa football",
	jersyNumber: 1 - 10,
	age: 20 - 30,
	image: "https://image.png",
};

export default players;
