import React, { useState, useEffect } from 'react';
import AnnouncementSection from '../AnnouncementSection';
import { useNavigate } from 'react-router-dom';
import { LogOut, Plus, Edit, Trash2, X, Save, Image as ImageIcon } from 'lucide-react';

export default function AdminDashboard() {
  const [pageData, setPageData] = useState<any>(null);
  const [editingSection, setEditingSection] = useState<any>(null);
  const navigate = useNavigate();
  const token = localStorage.getItem('admin_token');

  const fetchPageData = () => {
    fetch('http://localhost:3002/api/pages/home')
      .then(res => res.json())
      .then(data => setPageData(data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchPageData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  const handleSaveSection = async (section: any) => {
    const isNew = !section.id;
    const url = isNew ? 'http://localhost:3002/api/admin/sections' : `http://localhost:3002/api/admin/sections/${section.id}`;
    const method = isNew ? 'POST' : 'PUT';

    await fetch(url, {
      method,
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` 
      },
      body: JSON.stringify(section)
    });
    setEditingSection(null);
    fetchPageData();
  };

  const handleDeleteSection = async (id: number) => {
    if (!window.confirm('本当にこのセクションを削除しますか？')) return;
    await fetch(`http://localhost:3002/api/admin/sections/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchPageData();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    if (!e.target.files?.[0]) return;
    const formData = new FormData();
    formData.append('image', e.target.files[0]);

    const res = await fetch('http://localhost:3002/api/admin/upload', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });
    const data = await res.json();
    if (data.url) callback('http://localhost:3002' + data.url);
  };

  if (!pageData) return <div className="p-8">読み込み中...</div>;

  return (
    <div className="min-h-screen bg-base text-ink">
      <header className="bg-white border-b border-ink/10 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold text-primary">サイト管理ダッシュボード</h1>
        <div className="flex gap-4">
          <a href="/" target="_blank" rel="noreferrer" className="text-sm font-medium text-secondary hover:underline flex items-center">
            サイトを確認
          </a>
          <button onClick={handleLogout} className="flex items-center gap-2 text-ink/60 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" /> ログアウト
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 md:p-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">{pageData.title} の編集</h2>
            <p className="text-ink/60 text-sm">セクションの追加・編集・並び替えが可能です。</p>
          </div>
          <button 
            onClick={() => setEditingSection({ page_id: pageData.id, type: 'custom', sort_order: (pageData.sections?.length || 0) * 10 + 10, content: {} })}
            className="bg-primary text-white px-6 py-3 rounded-sm flex items-center gap-2 hover:bg-primary/90 transition-colors text-sm"
          >
            <Plus className="w-4 h-4" /> 新規セクション追加
          </button>
        </div>

        <div className="space-y-4">
          {pageData.sections?.map((section: any) => (
            <div key={section.id} className="bg-white p-6 rounded-sm shadow-sm border border-ink/10 flex justify-between items-center group hover:border-secondary/30 transition-colors">
              <div>
                <span className="inline-block px-2 py-1 bg-ink/5 text-ink/60 text-xs font-bold uppercase rounded-sm mr-4 tracking-wider">
                  {section.type}
                </span>
                <span className="font-medium text-primary text-lg">
                  {section.content?.sectionTitle || section.content?.title || '未設定のセクション'}
                </span>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setEditingSection(section)} className="p-2 text-ink/60 hover:text-secondary bg-ink/5 rounded-sm">
                  <Edit className="w-5 h-5" />
                </button>
                <button onClick={() => handleDeleteSection(section.id)} className="p-2 text-ink/60 hover:text-red-500 bg-ink/5 rounded-sm">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Editing Modal */}
      {editingSection && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/20" onClick={() => setEditingSection(null)}></div>
          <div className="relative w-full max-w-xl bg-white h-full shadow-2xl flex flex-col animate-slide-in-right">
            <div className="p-6 border-b border-ink/10 flex justify-between items-center bg-base/50">
              <h3 className="font-bold text-lg text-primary">{editingSection.id ? 'セクションの編集' : '新規セクションの追加'}</h3>
              <button onClick={() => setEditingSection(null)} className="text-ink/50 hover:text-ink"><X className="w-6 h-6" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="block text-sm font-bold text-ink/80 mb-2">セクションタイプ</label>
                <select 
                  value={editingSection.type}
                  onChange={e => setEditingSection({...editingSection, type: e.target.value})}
                  className="w-full border border-ink/20 px-4 py-2 rounded-sm"
                >
                  <option value="hero">ヒーロー（トップ画像）</option>
                  <option value="about">About Us（理念）</option>
                  <option value="services">Core Services（事業案内）</option>
                  <option value="strengths">Our Strengths（当団体の強み）</option>
                  <option value="membership">Membership（会員制度）</option>
                  <option value="company">Company（法人案内）</option>
                  <option value="announcement">お知らせ</option>
                  <option value="custom">カスタムテキスト</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-ink/80 mb-4">セクションコンテンツ編集</label>
                
                {editingSection.content && typeof editingSection.content === 'object' && Object.keys(editingSection.content).map(key => {
                  const val = editingSection.content[key];
                  if (typeof val === 'string') {
                    return (
                      <div key={key} className="mb-4">
                        <label className="block text-xs font-bold text-ink/60 uppercase tracking-widest mb-1">{key}</label>
                        {val.length > 50 ? (
                          <textarea 
                            value={val}
                            onChange={e => setEditingSection({...editingSection, content: {...editingSection.content, [key]: e.target.value}})}
                            className="w-full border border-ink/20 px-4 py-2 rounded-sm bg-base/50 focus:bg-white focus:border-secondary transition-colors"
                            rows={4}
                          />
                        ) : (
                          <input 
                            type="text" 
                            value={val}
                            onChange={e => setEditingSection({...editingSection, content: {...editingSection.content, [key]: e.target.value}})}
                            className="w-full border border-ink/20 px-4 py-2 rounded-sm bg-base/50 focus:bg-white focus:border-secondary transition-colors"
                          />
                        )}
                      </div>
                    );
                  }
                  return null;
                })}

                <div className="mt-4">
                  <label className="inline-flex items-center space-x-2">
                    <input type="checkbox" checked={editingSection.is_visible !== false} onChange={e => setEditingSection({ ...editingSection, is_visible: e.target.checked })} className="form-checkbox h-4 w-4 text-primary" />
                    <span className="text-sm text-ink/80">表示</span>
                  </label>
                </div>
                {editingSection.type === 'announcement' && (
                  <div className="mt-6 border-t border-ink/10 pt-6">
                    <h4 className="font-bold text-primary mb-2">プレビュー</h4>
                    <AnnouncementSection content={editingSection.content} />
                  </div>
                )}
                  <label className="block text-sm font-bold text-ink/80 mb-2">JSONエディタ（高度な編集用・アイテムデータ等）</label>
                  <textarea 
                    value={JSON.stringify(editingSection.content, null, 2)}
                    onChange={e => {
                      try {
                        setEditingSection({...editingSection, content: JSON.parse(e.target.value)});
                      } catch(err) {}
                    }}
                    className="w-full h-32 border border-ink/20 px-4 py-2 rounded-sm font-mono text-xs bg-ink/5"
                  />
                </div>


              <div>
                <label className="block text-sm font-bold text-ink/80 mb-2">画像アップロード</label>
                <div className="border-2 border-dashed border-ink/20 rounded-sm p-8 text-center hover:bg-ink/5 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={e => handleImageUpload(e, url => {
                      alert(`画像がアップロードされました。以下のURLをJSONの該当箇所に貼り付けてください。\n\n${url}`);
                    })}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-ink/40" />
                  <p className="text-sm text-ink/60">クリックして画像を選択</p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-ink/10 bg-base/50 flex justify-end gap-4">
              <button onClick={() => setEditingSection(null)} className="px-6 py-2 text-ink/60 hover:text-ink font-medium">キャンセル</button>
              <button 
                onClick={() => handleSaveSection(editingSection)}
                className="bg-primary text-white px-8 py-2 rounded-sm font-medium hover:bg-primary/90 flex items-center gap-2"
              >
                <Save className="w-4 h-4" /> 保存する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
