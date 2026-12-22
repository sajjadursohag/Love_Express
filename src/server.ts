import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { Pool } from "pg";
const app: Application = express();
const port = 3000;

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_exPL42Zmfrnu@ep-fancy-dream-biqze2wt-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
});

console.log(pool);

app.get("/", (req: Request, res: Response) => {
  console.log(req);
  //   res.send("This is Root Route");
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "Sajjadur Rahman",
  });
});

app.post("/", async (req: Request, res: Response) => {
  // console.log(req.body);
  const { name, age, password } = req.body;
  // console.log(password);
  res.status(200).json({
    success: true,
    message: "This is a test API",
    data: { name, age },
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
