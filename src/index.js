import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import dotenv from "dotenv"

// Import routes
import playlistRoutes from "./routes/playlist.js"
import historyRoutes from "./routes/history.js"
import ratingsRoutes from "./routes/ratings.js"
import lookupRoutes from "./routes/lookup.js"
import sortRoutes from "./routes/sort.js"
import miniPlayerRoutes from "./routes/miniPlayer.js"
import snapshotRoutes from "./routes/snapshot.js"

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  }),
)
app.use(morgan("combined"))
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV,
  })
})

// API Routes
app.use("/api/playlist", playlistRoutes)
app.use("/api/history", historyRoutes)
app.use("/api/ratings", ratingsRoutes)
app.use("/api/lookup", lookupRoutes)
app.use("/api/sort", sortRoutes)
app.use("/api/mini-player", miniPlayerRoutes)
app.use("/api/snapshot", snapshotRoutes)

// Global error handler
app.use((err, req, res, next) => {
  console.error("Error:", err.stack)
  res.status(err.status || 500).json({
    error: {
      message: err.message || "Internal Server Error",
      status: err.status || 500,
      timestamp: new Date().toISOString(),
    },
  })
})

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    error: {
      message: "Route not found",
      status: 404,
      path: req.originalUrl,
    },
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🎵 PlayWise Backend Server running on port ${PORT}`)
  console.log(`🌍 Environment: ${process.env.NODE_ENV}`)
  console.log(`🔗 CORS Origin: ${process.env.CORS_ORIGIN}`)
  console.log(`📊 Health Check: http://localhost:${PORT}/health`)
})

export default app
