import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Ticket, Mail, Lock, User, Hash, Users } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: 'b1e1@test.com',
    password: 'password123',
    batchId: '1',
    squadId: '1'
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call for now until backend hookup
    setTimeout(() => {
      if (isLogin) {
        login({ name: 'Alexander (B1N1)', email: formData.email, role: 'employee', batchId: 1, squadId: 1 }, 'mock_token');
        toast.success('Successfully logged in!', {
          style: { background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0' }
        });
      } else {
        login({ name: formData.name, email: formData.email, role: 'employee', batchId: Number(formData.batchId), squadId: Number(formData.squadId) }, 'mock_token');
        toast.success('Account created successfully!', {
          style: { background: '#fff', color: '#0f172a', border: '1px solid #e2e8f0' }
        });
      }
      navigate('/');
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] py-12 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[20%] w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none transition-all duration-1000"></div>
      
      <div className="w-full max-w-md p-8 relative z-10 transition-all duration-500">
        <div className="bg-white/80 backdrop-blur-xl border border-slate-200 p-8 rounded-3xl shadow-xl shadow-slate-200/50 relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r transition-colors duration-500 ${isLogin ? 'from-indigo-400 to-purple-500' : 'from-emerald-400 to-teal-500'}`}></div>
          
          <div className="flex justify-center mb-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg rotate-[10deg] hover:rotate-0 transition-all duration-500 ${isLogin ? 'bg-gradient-to-tr from-indigo-500 to-purple-600 shadow-indigo-200' : 'bg-gradient-to-tr from-emerald-500 to-teal-600 shadow-emerald-200'}`}>
              <Ticket className="text-white w-8 h-8" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-center mb-2 tracking-tight text-slate-900">SeatMatrix</h2>
          <div className="flex justify-center gap-4 mb-8 border-b border-slate-200 pb-4">
            <button
              type="button"
              onClick={() => setIsLogin(true)}
              className={`text-sm font-medium transition-colors ${isLogin ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Sign In
            </button>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={() => setIsLogin(false)}
              className={`text-sm font-medium transition-colors ${!isLogin ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Requirements? Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1 animate-in slide-in-from-left-4 fade-in duration-300">
                <label className="text-sm font-medium text-slate-500 pl-1">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <User size={18} />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required={!isLogin}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 text-slate-900 transition-all placeholder:text-slate-400"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-500 pl-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-900 transition-all placeholder:text-slate-400 ${isLogin ? 'focus:border-indigo-400 focus:ring-indigo-400' : 'focus:border-emerald-400 focus:ring-emerald-400'}`}
                  placeholder="name@company.com"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-500 pl-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-slate-900 transition-all placeholder:text-slate-400 ${isLogin ? 'focus:border-indigo-400 focus:ring-indigo-400' : 'focus:border-emerald-400 focus:ring-emerald-400'}`}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {!isLogin && (
              <div className="flex gap-4 animate-in slide-in-from-right-4 fade-in duration-300">
                <div className="space-y-1 flex-1">
                  <label className="text-sm font-medium text-slate-500 pl-1">Batch</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Users size={16} />
                    </div>
                    <select
                      name="batchId"
                      value={formData.batchId}
                      onChange={handleChange}
                      className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 text-slate-900 transition-all appearance-none cursor-pointer"
                    >
                      <option value="1">Batch 1</option>
                      <option value="2">Batch 2</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1 flex-1">
                  <label className="text-sm font-medium text-slate-500 pl-1">Squad</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Hash size={16} />
                    </div>
                    <select
                      name="squadId"
                      value={formData.squadId}
                      onChange={handleChange}
                      className="w-full pl-9 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 text-slate-900 transition-all appearance-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5].map(num => <option key={num} value={num}>Squad {num}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 mt-4 font-semibold rounded-xl transition-all flex items-center justify-center gap-2 group disabled:opacity-70 mt-6 text-white shadow-md ${
                isLogin 
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-indigo-300' 
                : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-emerald-300'
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                  <div className="group-hover:translate-x-1 transition-transform">→</div>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
