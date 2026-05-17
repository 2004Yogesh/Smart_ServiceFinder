const Message = require('../models/Message');

// Track online users: Map<socketId, { userId, name, role }>
const onlineUsers = new Map();

const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // User comes online
    socket.on('userOnline', (userData) => {
      onlineUsers.set(socket.id, {
        userId: userData.userId,
        name: userData.name,
        role: userData.role,
      });
      io.emit('onlineUsers', getOnlineUserIds());
    });

    // Join a chat room
    socket.on('joinRoom', (roomId) => {
      socket.join(roomId);
      console.log(`📥 ${socket.id} joined room: ${roomId}`);
    });

    // Leave a chat room
    socket.on('leaveRoom', (roomId) => {
      socket.leave(roomId);
    });

    // Send message
    socket.on('sendMessage', async (data) => {
      try {
        const message = await Message.create({
          roomId: data.roomId,
          sender: {
            id: data.sender.id,
            name: data.sender.name,
            role: data.sender.role,
          },
          text: data.text,
        });

        io.to(data.roomId).emit('newMessage', message);
      } catch (err) {
        socket.emit('messageError', { error: 'Failed to send message' });
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      socket.to(data.roomId).emit('userTyping', {
        userId: data.userId,
        name: data.name,
      });
    });

    socket.on('stopTyping', (data) => {
      socket.to(data.roomId).emit('userStopTyping', {
        userId: data.userId,
      });
    });

    // Mark messages as read
    socket.on('markRead', async (data) => {
      try {
        await Message.updateMany(
          { roomId: data.roomId, 'sender.id': { $ne: data.userId }, read: false },
          { read: true }
        );
        socket.to(data.roomId).emit('messagesRead', { roomId: data.roomId, userId: data.userId });
      } catch (err) {
        console.error('Mark read error:', err);
      }
    });

    // Disconnect
    socket.on('disconnect', () => {
      onlineUsers.delete(socket.id);
      io.emit('onlineUsers', getOnlineUserIds());
      console.log(`🔌 Socket disconnected: ${socket.id}`);
    });
  });
};

const getOnlineUserIds = () => {
  return Array.from(onlineUsers.values()).map((u) => u.userId);
};

module.exports = initializeSocket;
