import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import jwt from 'jsonwebtoken';
import cookie from 'cookie'; // Make sure you have run 'npm install cookie'
import Booking from './src/models/booking.model.js';
import connectDB from './src/services/db.service.js';
import { initializeFirebaseAdmin } from './src/services/firebase.service.js';
import User from './src/models/user.model.js';
import { saveMessage } from './src/controllers/chat.controller.js';
import { createNotification } from './src/controllers/notification.controller.js';
// Import all routes
import authRoutes from './src/routes/auth.routes.js';
import userRoutes from './src/routes/user.routes.js';
import serviceRoutes from './src/routes/service.routes.js';
import bookingRoutes from './src/routes/booking.routes.js';
import reviewRoutes from './src/routes/review.routes.js';
import notificationRoutes from './src/routes/notifications.routes.js';
import transactionRoutes from './src/routes/transaction.routes.js';
import razorpayRoutes from './src/routes/razorpay.routes.js';
import chatRoutes from './src/routes/chat.routes.js';
import adminRoutes from './src/routes/admin.routes.js';

// Initialize Database and Firebase
connectDB();
initializeFirebaseAdmin();

// 1. Initialize the Express app
const app = express();
// 2. Create the HTTP server using the app
const server = http.createServer(app);
// 3. Attach Socket.IO to the HTTP server
// const io = new Server(server, {
//   cors: {
//     origin: process.env.FRONTEND_URL || 'http://localhost:3000',
//     credentials: true // Important for HttpOnly cookies
//   },
// });

// // Middleware
// app.use(cors({
//   origin: process.env.FRONTEND_URL || 'http://localhost:3000',
//   credentials: true,
// }));


const allowedOrigins = [
    'http://localhost:3000',
    'https://sarviq.com',
    process.env.FRONTEND_URL // Your Vercel URL comes from this variable
];

// 🚀 ADDING DEBUGGING LOGS
console.log("--- CORS CONFIGURATION ---");
console.log("Allowed Origins:", allowedOrigins);
console.log("FRONTEND_URL from environment:", process.env.FRONTEND_URL);
console.log("--------------------------");


const corsOptions = {
    origin: function (origin, callback) {
        // 🚀 This log will show us the EXACT origin of the incoming request
        console.log(`[CORS CHECK] Request received from origin: ${origin}`);
        
        if (!origin || allowedOrigins.indexOf(origin) !== -1) {
            console.log(`[CORS CHECK] Origin allowed: ${origin}`);
            callback(null, true);
        } else {
            console.error(`[CORS CHECK] Origin BLOCKED: ${origin}`);
            callback(new Error('This origin is not allowed by the CORS policy.'));
        }
    },
    credentials: true,
};

const io = new Server(server, {
    cors: corsOptions,
});

app.use(cors(corsOptions));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Temporary debug endpoints (safe to remove after testing)
app.get('/api/health', (req, res) => {
  // Return a minimal health response and echo origin/header info for debugging
  return res.json({ ok: true, origin: req.headers.origin || null });
});

app.get('/__debug/headers', (req, res) => {
  // WARNING: This endpoint echoes headers and may expose sensitive info. Use for short-term debugging only.
  res.json({ headers: req.headers });
});

// Global cookie enforcement middleware
// Ensures all cookies use SameSite=Lax and Secure=false (even in production)
app.use((req, res, next) => {
  // Attach io for downstream handlers
  req.io = io;
  next();
});

// API Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/services', serviceRoutes);
app.use('/bookings', bookingRoutes);
app.use('/reviews', reviewRoutes);
app.use('/notifications', notificationRoutes);
app.use('/wallet/transactions', transactionRoutes);
app.use('/razorpay', razorpayRoutes);
app.use('/chat', chatRoutes);
app.use('/admin', adminRoutes);

// Robust Socket.IO Authentication Middleware
// ENGINE.IO EARLY DEBUG: logs when the low-level engine receives a connection
// This runs before the Socket.IO auth middleware and helps determine whether
// the websocket upgrade ever reaches this Node process (useful when nginx
// returns 502 or silently drops upgrades).
try {
  io.engine && io.engine.on && io.engine.on('connection', (engineSocket) => {
    try {
      const reqHeaders = engineSocket.request && engineSocket.request.headers;
      const reqUrl = engineSocket.request && engineSocket.request.url;
      const originHeader = reqHeaders && reqHeaders.origin;
      const hasCookieHeader = !!(reqHeaders && reqHeaders.cookie);
  const secProtocol = reqHeaders && (reqHeaders['sec-websocket-protocol'] || reqHeaders['Sec-WebSocket-Protocol']);
  const secKey = reqHeaders && (reqHeaders['sec-websocket-key'] || reqHeaders['Sec-WebSocket-Key']);
  const remoteAddr = engineSocket.request && engineSocket.request.socket && engineSocket.request.socket.remoteAddress;
  console.log(`[ENGINE.IO CONNECTION] id=${engineSocket.id || '<no-id>'} url=${reqUrl || '<<no-url>>'} origin=${originHeader || '<<none>>'} hasCookie=${hasCookieHeader} sec-proto=${secProtocol || '<<none>>'} sec-key=${secKey ? '<<present>>' : '<<none>>'} remote=${remoteAddr || '<<unknown>>'}`);
      // log any low-level engine errors for this socket
      try {
        engineSocket.on && engineSocket.on('error', (err) => {
          console.error('[ENGINE.IO SOCKET ERROR] ', err && err.message ? err.message : err);
        });
      } catch (e) {
        console.error('Failed to attach engineSocket error handler', e);
      }
    } catch (err) {
      console.error('[ENGINE.IO CONNECTION] debug failed', err);
    }
  });
} catch (e) {
  console.error('Failed to attach engine.io debug hook', e);
}

// Catch Socket.IO middleware/handshake errors at server-level to make them visible
try {
  io.on && io.on('connection_error', (err) => {
    try {
      console.error('[SOCKET.IO CONNECTION_ERROR]', err && err.message ? err.message : err);
    } catch (e) {
      console.error('Failed to log socket.io connection_error', e);
    }
  });
} catch (e) {
  console.error('Failed to attach socket.io connection_error handler', e);
}

// Listen for namespace-level connection errors (handshake/auth failures)
try {
  io.of && io.of('/').on && io.of('/').on('connect_error', (err, socket) => {
    try {
      console.error('[NAMESPACE CONNECT_ERROR]', err && err.message ? err.message : err, 'socketId=', socket && socket.id);
    } catch (e) {
      console.error('Failed to log namespace connect_error', e);
    }
  });
} catch (e) {
  console.error('Failed to attach namespace connect_error handler', e);
}

// Surface uncaught rejections / exceptions to logs to ensure we don't miss handshake crashes
process.on('unhandledRejection', (reason, p) => {
  console.error('Unhandled Rejection at:', p, 'reason:', reason);
});
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception thrown:', err && err.stack ? err.stack : err);
});

io.use(async (socket, next) => {
  let token;

  // Debug: show whether the handshake included Origin/Cookie/auth payload (don't print token)
  try {
    const originHeader = socket.handshake.headers && socket.handshake.headers.origin;
    const hasCookieHeader = !!(socket.handshake.headers && socket.handshake.headers.cookie);
    const hasAuthPayload = !!(socket.handshake.auth && socket.handshake.auth.token);
    console.log(`[SOCKET HANDSHAKE] id=${socket.id} origin=${originHeader || '<<none>>'} hasCookie=${hasCookieHeader} hasAuthPayload=${hasAuthPayload}`);
  } catch (e) {
    console.error('[SOCKET HANDSHAKE] debug failed', e);
  }

  // 1. Try to get token from the auth payload (for non-HttpOnly cookies)
  if (socket.handshake.auth && socket.handshake.auth.token) {
    token = socket.handshake.auth.token;
  }
  // 2. If not found, try to get it from the HTTP cookie headers (for HttpOnly cookies)
  else if (socket.handshake.headers.cookie) {
    const cookies = cookie.parse(socket.handshake.headers.cookie);
    token = cookies.authToken; // The cookie must be named 'authToken'
  }

  if (!token) {
    return next(new Error('Authentication error: Token not provided.'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = await User.findById(decoded.id).select('-password');
    if (!socket.user) {
      return next(new Error('Authentication error: User not found.'));
    }
    next();
  } catch (error) {
    console.error('Detailed JWT Error:', error.name, error.message);
    next(new Error('Authentication error: Invalid token.'));
  }
});

// Store socket connections by userId for targeted events
const userSockets = new Map();

// Socket.IO Connection Handling
io.on('connection', (socket) => {
  console.log(`✅ User connected: ${socket.user.name} (${socket.id})`);

  // Identify user and store socket ID
  if (socket.user && socket.user.id) {
    userSockets.set(socket.user.id.toString(), socket.id);

        const userRoom = socket.user.id.toString();
    socket.join(userRoom);
    // 🚀 START DEBUGGING LOG
    console.log(`[REAL-TIME DEBUG] ---> User ${socket.user.name} has joined their personal room: ${userRoom}`);
    // 🚀 END DEBUGGING LOG
  }

  // Listen for joinRoom (already present for chat)
  socket.on('joinRoom', (bookingId) => {
    socket.join(bookingId);
    console.log(`[JOIN] User ${socket.user.name} joined room: ${bookingId}`);
  });

  socket.on('sendMessage', async (messageData) => {
    // 1. Save the message to the database
    const savedMessage = await saveMessage(messageData);

    if (savedMessage) {
      // 2. Broadcast the message to everyone in the room (including the sender)
      io.to(messageData.bookingId).emit('receiveMessage', savedMessage);
      console.log(`[BROADCAST] Sent message to room: ${messageData.bookingId}`);

      // ✅ --- START: CORRECTED OFFLINE NOTIFICATION LOGIC --- ✅
      try {
        const booking = await Booking.findById(messageData.bookingId).populate('service', 'title');
        if (!booking) return;

        // Correctly identify the recipient from the booking's user and provider
        const participants = [booking.user, booking.provider];
        const recipientId = participants.find(p => p.toString() !== savedMessage.sender._id.toString());
        
        if (!recipientId) return;

        const socketsInRoom = await io.in(messageData.bookingId).fetchSockets();
        
        const isRecipientOnline = socketsInRoom.some(s => s.user.id.toString() === recipientId.toString());

        if (!isRecipientOnline) {
             console.log(`[OFFLINE] Recipient ${recipientId} is not in the room. Sending notification.`);
             await createNotification(
                recipientId,
                `New message from ${savedMessage.sender.name}`,
                `You have a new message regarding your booking for "${booking.service.title}".`,
                'booking',
                
             );
        }
      } catch (e) {
        console.error("Failed to send offline notification", e);
      }
      // ✅ ---  END: CORRECTED OFFLINE NOTIFICATION LOGIC  --- ✅
    }
  });

  // Listen for booking update events from backend controllers (emit to room or user)
  // Example: socket.on('bookingUpdated', (data) => { ... })

  socket.on('disconnect', () => {
    console.log(`❌ User disconnected: ${socket.user.name} (${socket.id})`);
    for (const [userId, id] of userSockets.entries()) {
      if (id === socket.id) userSockets.delete(userId);
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

// Start the HTTP server, which includes Express and Socket.IO
server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Export io and userSockets for use in controllers
export { io, userSockets };