import express from "express"

const app = express()
const PORT = 3000

app.use(express.json())

app.get("/", (req, res) => {
    res.status(200).json({
        mensaje: "API de proyectos funcionando"
    })
})

app.listen(PORT, () => {
    console.log(`Servidor REST ejecutándose eh http://localhost:${PORT}`)
})