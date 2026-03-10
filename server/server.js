const cluster = require("cluster");
const os = require("os");
const express = require("express");
const cors = require("cors");
const searchRoutes = require("./routes/searchRoutes");

const NUM_WORKERS = os.cpus().length;

if (cluster.isPrimary) {
  console.log(`Primary process ${process.pid}`);

  for (let i = 0; i < NUM_WORKERS; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} else {
  const app = express();
  const PORT = 5000;

  app.use(cors());
  app.use(express.json());

  app.use("/api", searchRoutes);

  app.listen(PORT, () => {
    console.log(`Worker ${process.pid} running on ${PORT}`);
  });
}
