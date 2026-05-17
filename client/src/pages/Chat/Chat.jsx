import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiPaperAirplane, HiChat } from 'react-icons/hi';
import { useTheme } from '../../hooks/useTheme';
import { useAuth } from '../../hooks/useAuth';
import { useSocket } from '../../hooks/useSocket';
import { getMessages, getChatRooms } from '../../services/dataService';
import EmptyState from '../../components/ui/EmptyState';
import { format } from 'date-fns';

const Chat = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { socket } = useSocket();
  const [searchParams] = useSearchParams();
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState(searchParams.get('room') || '');
  const [activeName, setActiveName] = useState(searchParams.get('name') || '');
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [typing, setTyping] = useState(false);
  const [typingUser, setTypingUser] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const userId = user?.id || user?._id;
  const d = theme === 'dark';

  useEffect(() => {
    const loadRooms = async () => {
      try { const res = await getChatRooms(); setRooms(res.data.rooms || []); } catch (e) {}
    };
    loadRooms();
  }, []);

  useEffect(() => {
    if (!activeRoom) return;
    const loadMessages = async () => {
      try { const res = await getMessages(activeRoom); setMessages(res.data.messages || []); } catch (e) {}
    };
    loadMessages();
    if (socket) {
      socket.emit('joinRoom', activeRoom);
      socket.on('newMessage', (msg) => setMessages((prev) => [...prev, msg]));
      socket.on('userTyping', (d) => { setTypingUser(d.name); setTyping(true); });
      socket.on('userStopTyping', () => { setTyping(false); setTypingUser(''); });
      return () => { socket.off('newMessage'); socket.off('userTyping'); socket.off('userStopTyping'); socket.emit('leaveRoom', activeRoom); };
    }
  }, [activeRoom, socket]);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !socket) return;
    socket.emit('sendMessage', { roomId: activeRoom, sender: { id: userId, name: user.name, role: user.role }, text: newMessage.trim() });
    socket.emit('stopTyping', { roomId: activeRoom, userId });
    setNewMessage('');
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);
    if (socket) {
      socket.emit('typing', { roomId: activeRoom, userId, name: user.name });
      clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => socket.emit('stopTyping', { roomId: activeRoom, userId }), 1500);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: d ? '#0B1120' : '#F8FAFC' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '24px' }}>
        <div style={{
          borderRadius: '20px', overflow: 'hidden',
          display: 'flex', height: 'calc(100vh - 140px)',
          background: d ? 'rgba(30,41,59,0.8)' : '#ffffff',
          border: `1px solid ${d ? 'rgba(51,65,85,0.5)' : 'rgba(226,232,240,0.6)'}`,
          boxShadow: d ? '0 8px 30px rgba(0,0,0,0.3)' : '0 8px 30px rgba(0,0,0,0.06)',
        }}>
          {/* Sidebar */}
          <div style={{
            width: '280px', borderRight: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
            flexShrink: 0, display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ padding: '18px 20px', borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}` }}>
              <h2 style={{ fontSize: '17px', fontWeight: '800', color: d ? '#ffffff' : '#0f172a' }}>Messages</h2>
            </div>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {activeRoom && (
                <button style={{
                  width: '100%', padding: '16px 20px', textAlign: 'left', border: 'none', cursor: 'pointer',
                  borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.3)' : 'rgba(226,232,240,0.5)'}`,
                  background: d ? 'rgba(99,102,241,0.1)' : '#EEF2FF',
                  fontFamily: 'Inter, system-ui, sans-serif',
                }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: d ? '#ffffff' : '#0f172a' }}>{activeName || 'Chat'}</div>
                </button>
              )}
              {rooms.map((room) => (
                <button key={room._id} onClick={() => { setActiveRoom(room._id); setActiveName(room.senderName); }}
                  style={{
                    width: '100%', padding: '14px 20px', textAlign: 'left', border: 'none', cursor: 'pointer',
                    borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.3)' : 'rgba(226,232,240,0.5)'}`,
                    background: activeRoom === room._id ? (d ? 'rgba(99,102,241,0.1)' : '#EEF2FF') : 'transparent',
                    transition: 'background 0.15s', fontFamily: 'Inter, system-ui, sans-serif',
                  }}>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: d ? '#ffffff' : '#0f172a' }}>{room.senderName}</div>
                  <p style={{ fontSize: '12px', color: d ? '#64748b' : '#94a3b8', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{room.lastMessage}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {activeRoom ? (
              <>
                {/* Chat Header */}
                <div style={{
                  padding: '14px 20px',
                  borderBottom: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
                  display: 'flex', alignItems: 'center', gap: '12px',
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#ffffff', fontWeight: '700', fontSize: '14px',
                  }}>{activeName?.[0] || 'C'}</div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '14px', color: d ? '#ffffff' : '#0f172a' }}>{activeName || 'Chat'}</div>
                    <div style={{ fontSize: '12px', color: '#10B981', fontWeight: '600' }}>
                      {typing ? `${typingUser} is typing...` : 'Online'}
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {messages.map((msg, idx) => {
                    const isMe = msg.sender?.id === userId;
                    return (
                      <motion.div key={msg._id || idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                        <div style={{
                          maxWidth: '70%', padding: '10px 16px', borderRadius: '18px',
                          ...(isMe ? {
                            background: 'linear-gradient(135deg, #4F46E5, #6D28D9)',
                            color: '#ffffff',
                            borderBottomRightRadius: '6px',
                          } : {
                            background: d ? 'rgba(51,65,85,0.5)' : '#f1f5f9',
                            color: d ? '#ffffff' : '#0f172a',
                            borderBottomLeftRadius: '6px',
                          }),
                        }}>
                          <p style={{ fontSize: '14px', lineHeight: '1.5' }}>{msg.text}</p>
                          <p style={{
                            fontSize: '10px', marginTop: '4px',
                            color: isMe ? 'rgba(199,210,254,0.7)' : '#94a3b8',
                          }}>
                            {msg.createdAt ? format(new Date(msg.createdAt), 'h:mm a') : ''}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} style={{
                  padding: '14px 20px',
                  borderTop: `1px solid ${d ? 'rgba(51,65,85,0.4)' : 'rgba(226,232,240,0.6)'}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <input value={newMessage} onChange={handleTyping} placeholder="Type a message..." autoFocus
                      style={{
                        flex: 1, padding: '10px 16px', borderRadius: '14px',
                        border: `2px solid ${d ? 'rgba(51,65,85,0.5)' : '#e2e8f0'}`,
                        background: d ? 'rgba(51,65,85,0.3)' : '#f8fafc',
                        fontSize: '14px', color: d ? '#ffffff' : '#0f172a',
                        outline: 'none', fontFamily: 'Inter, system-ui, sans-serif',
                      }} />
                    <button type="submit" disabled={!newMessage.trim()} style={{
                      padding: '10px', borderRadius: '12px', border: 'none', cursor: 'pointer',
                      background: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
                      color: '#ffffff', opacity: newMessage.trim() ? 1 : 0.4,
                      transition: 'opacity 0.2s',
                    }}>
                      <HiPaperAirplane style={{ width: '20px', height: '20px', transform: 'rotate(90deg)' }} />
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <EmptyState icon={HiChat} title="Select a conversation" message="Choose a chat or start from a worker profile" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
