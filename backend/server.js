import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import siswaRoutes from "./routes/siswaRoutes.js"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use(siswaRoutes)

const PORT = 8000

app.listen(PORT, () => {
    console.log(`Server Berjalan di http://localhost:${PORT}`);
})