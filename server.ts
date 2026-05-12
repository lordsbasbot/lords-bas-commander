import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc, collection, getDocs, deleteDoc } from "firebase/firestore";
import firebaseConfig from "./firebase-applet-config.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Firebase initialization for server
  const firebaseApp = initializeApp(firebaseConfig);
  const db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);

  // Bot check-in/long poll for commands
  app.post("/api/bot/checkin", async (req, res) => {
    const { botId = "default_bot", status: incomingStatus, activity, stats } = req.body;
    
    try {
      const botRef = doc(db, "bots", botId);
      // Fetch current data
      const botDoc = await getDoc(botRef);
      const currentData = botDoc.exists() ? botDoc.data() : {};
      const currentStatus = currentData.status || {};
      const currentSettings = currentData.settings || null;
      
      // Update bot status
      const updatedStatus = {
        ...currentStatus,
        online: true,
        lastSeen: new Date().toISOString(),
        currentAction: activity || "Idle",
        stats: stats || currentStatus.stats || { rss: "0", gems: "0", monsters: 0 }
      };

      await setDoc(botRef, {
        status: updatedStatus,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      // Fetch pending commands
      const cmdCollection = collection(db, "bots", botId, "commands");
      const cmdSnapshot = await getDocs(cmdCollection);
      const commands = cmdSnapshot.docs.map(d => ({ id: d.id, ...d.data() }));

      // Clean up commands after sending
      for (const cmdDoc of cmdSnapshot.docs) {
        await deleteDoc(cmdDoc.ref);
      }
      
      res.json({ 
        commands,
        settings: currentSettings,
        status: updatedStatus,
        serverTime: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error in bot checkin:", error);
      res.status(500).json({ error: "Checkin failed" });
    }
  });

  // Dashboard status
  app.get("/api/bot/status", async (req, res) => {
    const { botId = "default_bot" } = req.query;
    try {
      const botDoc = await getDoc(doc(db, "bots", botId as string));
      if (botDoc.exists()) {
        const data = botDoc.data();
        const status = data.status || {};
        
        // Dynamic online check (30 seconds timeout)
        const lastSeen = status.lastSeen ? new Date(status.lastSeen).getTime() : 0;
        const now = Date.now();
        const isOnline = now - lastSeen < 30000;
        
        res.json({
          ...status,
          online: isOnline
        });
      } else {
        res.json({ online: false, active: false, currentAction: "Offline" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch status" });
    }
  });

  // Dashboard send command
  app.post("/api/bot/command", async (req, res) => {
    const { botId = "default_bot", command, params } = req.body;
    try {
      const cmdCollection = collection(db, "bots", botId, "commands");
      const newCmdRef = doc(cmdCollection);
      await setDoc(newCmdRef, {
        command,
        params,
        timestamp: new Date().toISOString()
      });
      res.json({ success: true, commandId: newCmdRef.id });
    } catch (error) {
      res.status(500).json({ error: "Failed to queue command" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
