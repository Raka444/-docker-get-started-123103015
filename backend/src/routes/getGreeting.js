const GREETINGS = [
  "Halo dari Raka!",
  "Welcome to Docker App!",
  "Tugas Docker Berhasil!"
];

module.exports = async (req, res) => {
  res.send({
    greeting: GREETINGS[Math.floor(Math.random() * GREETINGS.length)],
  });
};