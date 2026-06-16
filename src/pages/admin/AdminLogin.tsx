import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin({ setIsAuthenticated }: { setIsAuthenticated: (val: boolean) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await fetch('http://localhost:3002/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('admin_token', data.token);
        setIsAuthenticated(true);
        navigate('/admin');
      } else {
        setError('IDまたはパスワードが間違っています。');
      }
    } catch (err) {
      setError('サーバーに接続できません。');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base px-6">
      <div className="bg-white p-8 md:p-12 rounded-sm shadow-xl w-full max-w-md border border-ink/5">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-primary mb-2">管理者ログイン</h2>
          <p className="text-ink/60 text-sm">コーディアス・コーポレーティブ</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-ink/80 mb-2">ログインID</label>
            <input 
              type="text" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full border border-ink/20 px-4 py-3 rounded-sm focus:outline-none focus:border-secondary transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/80 mb-2">パスワード</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border border-ink/20 px-4 py-3 rounded-sm focus:outline-none focus:border-secondary transition-colors"
              required
            />
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button 
            type="submit" 
            className="w-full bg-primary text-white py-4 font-medium tracking-widest hover:bg-primary/90 transition-colors rounded-sm"
          >
            ログイン
          </button>
        </form>
      </div>
    </div>
  );
}
