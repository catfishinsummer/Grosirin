import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Chat = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);
  const pollRef = useRef(null);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/chat/messages');
      setMessages(res.messages || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    // Poll every 5 seconds for new messages
    pollRef.current = setInterval(fetchMessages, 5000);
    return () => clearInterval(pollRef.current);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setSending(true);
    try {
      const res = await api.post('/chat/messages', { content: input.trim() });
      setMessages(prev => [...prev, res.message]);
      setInput('');
    } catch (err) {
      alert(err.message);
    } finally {
      setSending(false);
    }
  };

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  // Group messages by date
  const grouped = messages.reduce((acc, msg) => {
    const day = new Date(msg.createdAt).toDateString();
    if (!acc[day]) acc[day] = [];
    acc[day].push(msg);
    return acc;
  }, {});

  return (
    <div className="d-flex flex-column" style={{ height: '100vh', background: '#f0f4f8' }}>
      {/* Header */}
      <div className="d-flex align-items-center gap-3 px-4 py-3 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #1e40af, #3b82f6)', color: 'white', flexShrink: 0 }}>
        <button className="btn btn-sm btn-light rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: 36, height: 36 }}
          onClick={() => navigate('/dashboard')}>
          <i className="bi bi-arrow-left"></i>
        </button>
        <div className="d-flex align-items-center gap-3">
          <div className="rounded-circle d-flex align-items-center justify-content-center bg-white text-primary fw-bold"
            style={{ width: 44, height: 44, fontSize: '1.2rem' }}>
            <i className="bi bi-headset"></i>
          </div>
          <div>
            <div className="fw-bold fs-6">Admin Grosirin</div>
            <div className="small opacity-75 d-flex align-items-center gap-1">
              <span className="rounded-circle bg-success d-inline-block" style={{ width: 8, height: 8 }}></span>
              Layanan Pelanggan
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-grow-1 overflow-auto px-3 py-4" style={{ maxHeight: 'calc(100vh - 140px)' }}>
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary"></div>
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-5">
            <div className="bg-white rounded-4 p-5 shadow-sm mx-auto" style={{ maxWidth: 340 }}>
              <i className="bi bi-chat-heart text-primary" style={{ fontSize: '3.5rem' }}></i>
              <h5 className="fw-bold mt-3 mb-2">Mulai Percakapan</h5>
              <p className="text-muted small mb-0">Kirim pesan dan tim admin kami akan merespons secepatnya.</p>
            </div>
          </div>
        ) : (
          Object.entries(grouped).map(([day, dayMsgs]) => (
            <div key={day}>
              {/* Date divider */}
              <div className="text-center my-3">
                <span className="badge rounded-pill px-3 py-2 fw-normal small"
                  style={{ background: 'rgba(0,0,0,0.08)', color: '#555' }}>
                  {formatDate(dayMsgs[0].createdAt)}
                </span>
              </div>
              {dayMsgs.map((msg) => {
                const isMe = msg.senderRole === 'user';
                return (
                  <div key={msg.id}
                    className={`d-flex mb-2 ${isMe ? 'justify-content-end' : 'justify-content-start'}`}>
                    {!isMe && (
                      <div className="rounded-circle d-flex align-items-center justify-content-center me-2 flex-shrink-0"
                        style={{ width: 32, height: 32, background: '#3b82f6', color: 'white', fontSize: '0.8rem', alignSelf: 'flex-end' }}>
                        <i className="bi bi-headset"></i>
                      </div>
                    )}
                    <div style={{ maxWidth: '72%' }}>
                      <div className="px-3 py-2 shadow-sm"
                        style={{
                          background: isMe ? 'linear-gradient(135deg, #3b82f6, #1e40af)' : 'white',
                          color: isMe ? 'white' : '#1e293b',
                          borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                          wordBreak: 'break-word',
                          fontSize: '0.92rem',
                          lineHeight: 1.5
                        }}>
                        {msg.content}
                      </div>
                      <div className={`small mt-1 ${isMe ? 'text-end' : ''}`}
                        style={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                        {formatTime(msg.createdAt)}
                        {isMe && <i className={`bi ${msg.isRead ? 'bi-check-all text-info' : 'bi-check2'} ms-1`}></i>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-3 py-3 border-top bg-white shadow-sm" style={{ flexShrink: 0 }}>
        <form onSubmit={handleSend} className="d-flex align-items-center gap-2">
          <input
            type="text"
            className="form-control rounded-pill border-0 shadow-sm px-4"
            style={{ background: '#f1f5f9', fontSize: '0.95rem', height: 46 }}
            placeholder="Ketik pesan..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={sending}
            autoFocus
          />
          <button type="submit"
            className="btn rounded-circle d-flex align-items-center justify-content-center shadow flex-shrink-0"
            style={{ width: 46, height: 46, background: 'linear-gradient(135deg, #1e40af, #3b82f6)', color: 'white', border: 'none' }}
            disabled={sending || !input.trim()}>
            {sending
              ? <span className="spinner-border spinner-border-sm"></span>
              : <i className="bi bi-send-fill"></i>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
