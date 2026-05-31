import { useState } from 'react';
import { MessageSquare, AlertTriangle, Send, User } from 'lucide-react';
import { useStore } from '../store';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '../lib/utils';
import { v4 as uuidv4 } from 'uuid';

type Message = {
  id: string;
  author: string;
  content: string;
  createdAt: string;
};

export default function Community() {
  const user = useStore(state => state.user);
  const [activeTab, setActiveTab] = useState<'chat' | 'report'>('chat');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      author: 'Farmer Joe',
      content: 'Has anyone tried planting Romaine in pure clay lately? How did it go?',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    },
    {
      id: '2',
      author: 'Sarah Greens',
      content: 'I wouldn\'t recommend it. Romaine prefers sandy or loamy soil because clay holds too much water and causes root rot.',
      createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  
  const [reportForm, setReportForm] = useState({
    target: 'System',
    reason: ''
  });
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    setMessages([...messages, {
      id: uuidv4(),
      author: `${user?.firstName} ${user?.lastName}`,
      content: newMessage,
      createdAt: new Date().toISOString()
    }]);
    setNewMessage('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportForm.reason.trim()) return;
    setReportSubmitted(true);
    setTimeout(() => {
      setReportSubmitted(false);
      setReportForm({ target: 'System', reason: '' });
      setActiveTab('chat');
    }, 3000);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto font-sans h-full flex flex-col relative z-10 text-slate-100">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Community & Support</h1>
        <p className="text-emerald-400/80 mt-1">Connect with other farmers or report issues with the system.</p>
      </div>

      <div className="flex space-x-4 border-b border-white/10 mb-6 w-full">
        <button
          onClick={() => setActiveTab('chat')}
          className={cn(
            "pb-3 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 flex items-center",
            activeTab === 'chat' ? "border-emerald-400 text-emerald-400" : "border-transparent text-slate-400 hover:text-white"
          )}
        >
          <MessageSquare className="w-4 h-4 mr-2" /> Discussion
        </button>
        <button
          onClick={() => setActiveTab('report')}
          className={cn(
            "pb-3 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 flex items-center",
            activeTab === 'report' ? "border-emerald-400 text-emerald-400" : "border-transparent text-slate-400 hover:text-white"
          )}
        >
          <AlertTriangle className="w-4 h-4 mr-2" /> Report Issue
        </button>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 overflow-hidden shadow-lg">
            <div className="flex-1 overflow-auto p-6 space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.author === `${user?.firstName} ${user?.lastName}` ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[80%] ${msg.author === `${user?.firstName} ${user?.lastName}` ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 rounded-full bg-emerald-900/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold uppercase overflow-hidden">
                        {msg.author.charAt(0)}
                      </div>
                    </div>
                    <div className={`mx-3 flex flex-col ${msg.author === `${user?.firstName} ${user?.lastName}` ? 'items-end' : 'items-start'}`}>
                      <div className="flex items-center mb-1 space-x-2">
                        <span className="text-xs font-bold text-slate-300">{msg.author}</span>
                        <span className="text-[10px] text-slate-500">{formatDistanceToNow(new Date(msg.createdAt))} ago</span>
                      </div>
                      <div className={cn(
                        "p-4 rounded-2xl text-sm shadow-sm",
                        msg.author === `${user?.firstName} ${user?.lastName}` 
                          ? "bg-emerald-500/20 text-emerald-50 border border-emerald-500/30 rounded-tr-none" 
                          : "bg-white/10 text-slate-200 border border-white/10 rounded-tl-none"
                      )}>
                        {msg.content}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 bg-black/20 border-t border-white/10">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Share a tip or ask a question..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-emerald-400 focus:border-emerald-400 focus:outline-none placeholder-slate-500"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="disabled:opacity-50 bg-emerald-500 text-emerald-950 px-6 font-bold rounded-xl hover:bg-emerald-400 transition-colors flex items-center shadow-lg shadow-emerald-500/20"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'report' && (
          <div className="max-w-xl w-full">
            {reportSubmitted ? (
               <div className="bg-emerald-500/20 border border-emerald-500/40 rounded-3xl p-8 flex flex-col items-center justify-center text-center backdrop-blur-md">
                 <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                   <AlertTriangle className="w-8 h-8 text-emerald-400" />
                 </div>
                 <h3 className="text-xl font-bold text-white mb-2">Report Submitted Successfully</h3>
                 <p className="text-slate-300">Thank you for helping us keep our community safe and the system operational. Our support team will review this shortly.</p>
               </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-lg">
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white mb-2">File a Report</h2>
                  <p className="text-sm text-slate-400">If you are experiencing a technical bug or want to report inappropriate behavior, let us know.</p>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Report Target</label>
                    <select
                      value={reportForm.target}
                      onChange={(e) => setReportForm({ ...reportForm, target: e.target.value })}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-emerald-400 focus:border-emerald-400 outline-none appearance-none cursor-pointer"
                    >
                      <option value="System">System Bug / Technical Issue</option>
                      <option value="User">Another User</option>
                      <option value="Other">Other Query</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Detailed Reason</label>
                    <textarea
                      value={reportForm.reason}
                      onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value })}
                      required
                      placeholder="Please describe the issue in detail..."
                      rows={5}
                      className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-1 focus:ring-emerald-400 focus:border-emerald-400 outline-none placeholder-slate-600 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-500 text-emerald-950 py-3 rounded-xl font-bold text-sm shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 transition-colors"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
