import { useState, useEffect, useRef } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminChat = () => {
  const [chatUsers, setChatUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const bottomRef = useRef(null);
  const pollRef = useRef(null);

  const fetchChatUsers = async () => {
    try {
      const res = await api.get('/admin/chat/users');
      setChatUsers(res.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchMessages = async (userId) => {
    try {
      const res = await api.get(`/admin/chat/messages/${userId}`);
      setMessages(res.messages || []);
      // Refresh sidebar unread counts
      fetchChatUsers();
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMsgs(false);
    }
  };

  useEffect(() => {
    fetchChatUsers();
    const interval = setInterval(fetchChatUsers, 8000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!selectedUser) return;
    setLoadingMsgs(true);
    fetchMessages(selectedUser.user.id);
    clearInterval(pollRef.current);
    pollRef.current = setInterval(() => fetchMessages(selectedUser.user.id), 5000);
    return () => clearInterval(pollRef.current);
  }, [selectedUser?.user?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !selectedUser) return;
    setSending(true);
    try {
      const res = await api.post(`/admin/chat/messages/${selectedUser.user.id}`, { content: input.trim() });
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

  const grouped = messages.reduce((acc, msg) => {
    const day = new Date(msg.createdAt).toDateString();
    if (!acc[day]) acc[day] = [];
    acc[day].push(msg);
    return acc;
  }, {});

  return (
    <AdminLayout>
      <div className="d-flex gap-0 rounded-4 overflow-hidden shadow" style={{ height: 'calc(100vh - 130px)', border: '1px solid #e2e8f0' }}>
        
        {/* Sidebar - User List */}
        <div className="d-flex flex-column flex-shrink-0" style={{ width: 300, borderRight: '1px solid #e2e8f0', background: 'white' }}>
          <div className="px-3 py-3 border-bottom">
            <h6 className="fw-bold mb-0 d-flex align-items-center gap-2">
              <i className="bi bi-chat-dots-fill text-primary"></i> Pesan Masuk
            </h6>
          </div>
          <div className="overflow-auto flex-grow-1">
            {loadingUsers ? (
              <div className="text-center py-5"><div className="spinner-border spinner-border-sm text-primary"></div></div>
            ) : chatUsers.length === 0 ? (
              <div className="text-center py-5 text-muted small px-3">
                <i className="bi bi-inbox fs-2 d-block mb-2 opacity-50"></i>
                Belum ada pesan dari pelanggan
              </div>
            ) : (
              chatUsers.map((cu) => (
                <div key={cu.user.id}
                  className="d-flex align-items-center gap-3 px-3 py-3 cursor-pointer"
                  style={{
                    background: selectedUser?.user.id === cu.user.id ? '#eff6ff' : 'transparent',
                    borderLeft: selectedUser?.user.id === cu.user.id ? '3px solid #3b82f6' : '3px solid transparent',
                    cursor: 'pointer',
                    borderBottom: '1px solid #f1f5f9',
                    transition: 'background 0.15s'
                  }}
                  onClick={() => { setSelectedUser(cu); setMessages([]); }}>
                  <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0"
                    style={{ width: 42, height: 42, background: '#dbeafe', color: '#1e40af', fontSize: '1rem' }}>
                    {cu.user.nama?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-grow-1 overflow-hidden">
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="fw-semibold text-truncate small">{cu.user.nama}</span>
                      {cu.unreadCount > 0 && (
                        <span className="badge bg-primary rounded-pill" style={{ fontSize: '0.7rem' }}>{cu.unreadCount}</span>
                      )}
                    </div>
                    <div className="text-muted text-truncate" style={{ fontSize: '0.78rem' }}>
                      {cu.lastMessage || '—'}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="d-flex flex-column flex-grow-1" style={{ background: '#f8fafc' }}>
          {!selectedUser ? (
            <div className="d-flex flex-column align-items-center justify-content-center h-100 text-muted">
              <i className="bi bi-chat-left-text" style={{ fontSize: '4rem', opacity: 0.2 }}></i>
              <p className="mt-3 fw-medium">Pilih percakapan untuk membalas</p>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="d-flex align-items-center gap-3 px-4 py-3 bg-white border-bottom shadow-sm">
                <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                  style={{ width: 40, height: 40, background: '#dbeafe', color: '#1e40af' }}>
                  {selectedUser.user.nama?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="fw-bold text-dark">{selectedUser.user.nama}</div>
                  <div className="text-muted small">{selectedUser.user.email}</div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-grow-1 overflow-auto px-3 py-4">
                {loadingMsgs ? (
                  <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
                ) : (
                  Object.entries(grouped).map(([day, dayMsgs]) => (
                    <div key={day}>
                      <div className="text-center my-3">
                        <span className="badge rounded-pill px-3 py-2 fw-normal small"
                          style={{ background: 'rgba(0,0,0,0.08)', color: '#555' }}>
                          {formatDate(dayMsgs[0].createdAt)}
                        </span>
                      </div>
                      {dayMsgs.map((msg) => {
                        const isAdmin = msg.senderRole === 'admin';
                        return (
                          <div key={msg.id}
                            className={`d-flex mb-2 ${isAdmin ? 'justify-content-end' : 'justify-content-start'}`}>
                            {!isAdmin && (
                              <div className="rounded-circle d-flex align-items-center justify-content-center me-2 fw-bold flex-shrink-0"
                                style={{ width: 30, height: 30, background: '#dbeafe', color: '#1e40af', fontSize: '0.8rem', alignSelf: 'flex-end' }}>
                                {selectedUser.user.nama?.charAt(0).toUpperCase()}
                              </div>
                            )}
                            <div style={{ maxWidth: '68%' }}>
                              <div className="px-3 py-2 shadow-sm"
                                style={{
                                  background: isAdmin ? 'linear-gradient(135deg, #3b82f6, #1e40af)' : 'white',
                                  color: isAdmin ? 'white' : '#1e293b',
                                  borderRadius: isAdmin ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                  wordBreak: 'break-word',
                                  fontSize: '0.92rem',
                                  lineHeight: 1.5
                                }}>
                                {msg.content}
                              </div>
                              <div className={`small mt-1 ${isAdmin ? 'text-end' : ''}`}
                                style={{ color: '#94a3b8', fontSize: '0.72rem' }}>
                                {formatTime(msg.createdAt)}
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
              <div className="px-3 py-3 bg-white border-top">
                <form onSubmit={handleSend} className="d-flex align-items-center gap-2">
                  <input
                    type="text"
                    className="form-control rounded-pill border-0 shadow-sm px-4"
                    style={{ background: '#f1f5f9', fontSize: '0.95rem', height: 46 }}
                    placeholder={`Balas ke ${selectedUser.user.nama}...`}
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
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminChat;
