import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, googleLoginUser } from '../api/authService';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

export default function AuthPage() {
  const navigate = useNavigate();
  const googleSignInRef = useRef(null);

  const [isRightPanelActive, setIsRightPanelActive] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  const [loginError, setLoginError] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // ==================== Google Sign-In Init ====================
  const handleGoogleCredential = async (response) => {
    setLoading(true);
    setLoginError('');
    try {
      const data = await googleLoginUser(response.credential);
      if (data.status === 'success') {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('role', data.role);
        navigate(data.role === 'admin' ? '/admin' : '/');
      }
    } catch (err) {
      setLoginError(err.message || 'เข้าสู่ระบบด้วย Google ไม่สำเร็จ');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initGoogle = () => {
      if (window.google && GOOGLE_CLIENT_ID) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCredential,
        });
        if (googleSignInRef.current) {
          window.google.accounts.id.renderButton(googleSignInRef.current, {
            theme: 'outline',
            size: 'large',
            shape: 'pill',
            text: 'signin_with',
            locale: 'th',
            width: 220,
          });
        }
      }
    };

    // Google script may load after React mounts
    if (window.google) {
      initGoogle();
    } else {
      const interval = setInterval(() => {
        if (window.google) {
          clearInterval(interval);
          initGoogle();
        }
      }, 300);
      return () => clearInterval(interval);
    }
  }, []);

  const switchToSignIn = () => { setIsRightPanelActive(false); setRegError(''); setRegSuccess(''); setLoginError(''); };
  const switchToSignUp = () => { setIsRightPanelActive(true); setRegError(''); setRegSuccess(''); setLoginError(''); };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoading(true);
    try {
      const data = await loginUser(loginEmail, loginPassword);
      if (data.status === 'success') {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('role', data.role);
        navigate(data.role === 'admin' ? '/admin' : '/');
      }
    } catch (error) {
      setLoginError(error.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');
    if (regPassword !== regConfirmPassword) { setRegError('รหัสผ่านไม่ตรงกัน'); return; }
    setLoading(true);
    try {
      const data = await registerUser(regName, regEmail, regPassword);
      setRegSuccess(data.message || 'สมัครสมาชิกสำเร็จ!');
      setRegName(''); setRegEmail(''); setRegPassword(''); setRegConfirmPassword('');
      setTimeout(() => switchToSignIn(), 2000);
    } catch (error) {
      setRegError(error.message || 'ไม่สามารถสมัครสมาชิกได้');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f5f7] flex items-center justify-center font-sans p-4">
      <div className="relative w-full max-w-[850px] min-h-[540px] bg-white rounded-[13px] shadow-[25px_30px_55px_rgba(85,85,119,0.5)] overflow-hidden">

        {/* ==================== SIGN UP FORM ==================== */}
        <div className={`absolute top-0 left-0 w-[60%] h-full px-10 flex flex-col items-center justify-center bg-white transition-all duration-[600ms] ease-in-out ${isRightPanelActive ? 'translate-x-[66.7%] opacity-100 z-50' : 'opacity-0 z-10 pointer-events-none'}`}>
          <form className="w-full flex flex-col items-center" onSubmit={handleRegister}>
            <h1 className="text-2xl font-bold text-[#141E30] mb-2">ลงทะเบียนสมาชิกใหม่</h1>
            <span className="text-xs text-gray-500 mb-4">หรือใช้อีเมลในการลงทะเบียน</span>

            <FloatingInput type="text" placeholder="ชื่อ-นามสกุล" value={regName} onChange={(e) => setRegName(e.target.value)} />
            <FloatingInput type="email" placeholder="Email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
            <FloatingInput type="password" placeholder="รหัสผ่าน" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} />
            <FloatingInput type="password" placeholder="ยืนยันรหัสผ่าน" value={regConfirmPassword} onChange={(e) => setRegConfirmPassword(e.target.value)} />

            {regSuccess && <span className="text-green-600 text-xs mt-2 text-center">{regSuccess}</span>}
            {regError && <span className="text-[#ea2323] text-xs mt-2 text-center">* {regError}</span>}

            <button type="submit" disabled={loading} className="mt-5 px-11 py-3 bg-[#243B55] text-white text-xs font-bold uppercase tracking-wider rounded-full border border-[#141E30] transition-colors hover:bg-white hover:text-[#141E30] disabled:opacity-50">
              {loading ? 'กำลังดำเนินการ...' : 'Sign Up'}
            </button>
          </form>
        </div>

        {/* ==================== SIGN IN FORM ==================== */}
        <div className={`absolute top-0 left-0 w-[60%] h-full px-10 flex flex-col items-center justify-center bg-white transition-all duration-[600ms] ease-in-out ${isRightPanelActive ? 'translate-x-[20%] opacity-0 z-0 pointer-events-none' : 'translate-x-0 opacity-100 z-20'}`}>
          <form className="w-full flex flex-col items-center" onSubmit={handleLogin}>
            <h1 className="text-2xl font-bold text-[#141E30] mb-2">เข้าสู่ระบบ</h1>

            {/* Google Sign-In Button */}
            {GOOGLE_CLIENT_ID ? (
              <div className="my-4 flex flex-col items-center gap-2">
                <div ref={googleSignInRef}></div>
                <p className="text-xs text-gray-400">หรือ</p>
              </div>
            ) : (
              <div className="my-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-center max-w-xs">
                <p className="text-xs text-amber-700 font-medium">⚠️ ตั้งค่า Google Client ID</p>
                <p className="text-[10px] text-amber-600 mt-1">เพิ่ม <code className="bg-amber-100 px-1 rounded">VITE_GOOGLE_CLIENT_ID=xxx</code> ใน <code className="bg-amber-100 px-1 rounded">.env</code></p>
              </div>
            )}

            <span className="text-xs text-gray-500 mb-4">หรือระบุอีเมลและรหัสผ่าน</span>

            <FloatingInput type="email" placeholder="Email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} />
            <FloatingInput type="password" placeholder="Password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />

            {loginError && <span className="text-[#ea2323] text-xs mt-2 text-center">* {loginError}</span>}

            <a href="#" className="text-[14px] text-[#333] border-b-2 border-[#eee] pb-[3px] mt-4 mb-2 hover:text-[#141E30]">ลืมรหัสผ่าน?</a>

            <button type="submit" disabled={loading} className="mt-4 px-11 py-3 bg-[#243B55] text-white text-xs font-bold uppercase tracking-wider rounded-full border border-[#141E30] transition-colors hover:bg-white hover:text-[#141E30] disabled:opacity-50">
              {loading ? 'กำลังเข้าสู่ระบบ...' : 'Sign In'}
            </button>
          </form>
        </div>

        {/* ==================== OVERLAY CONTAINER ==================== */}
        <div className={`absolute top-0 left-[60%] w-[40%] h-full overflow-hidden transition-transform duration-[600ms] ease-in-out z-[99] ${isRightPanelActive ? '-translate-x-[150%]' : 'translate-x-0'}`}>
          <div className={`relative -left-[150%] h-full w-[250%] bg-gradient-to-r from-[#141E30] to-[#243B55] text-white transition-transform duration-[600ms] ease-in-out ${isRightPanelActive ? 'translate-x-[50%]' : 'translate-x-0'}`}>

            <div className={`absolute top-0 right-[60%] w-[340px] h-full flex flex-col justify-center items-center px-10 text-center transition-transform duration-[600ms] ease-in-out ${isRightPanelActive ? 'translate-x-[25%]' : '-translate-x-[12%]'}`}>
              <h1 className="text-3xl font-bold text-white mb-4">ยินดีต้อนรับ!</h1>
              <p className="text-sm font-light leading-[20px] tracking-wide mb-8">
                หากมีบัญชีในระบบนี้แล้ว <br />กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบ
              </p>
              <button onClick={switchToSignIn} className="px-11 py-[10px] bg-transparent text-white text-xs font-bold uppercase tracking-wider rounded-full border border-white transition-colors hover:bg-white hover:text-[#141E30]">
                Sign In
              </button>
            </div>

            <div className={`absolute top-0 right-0 w-[340px] h-full flex flex-col justify-center items-center px-10 text-center transition-transform duration-[600ms] ease-in-out ${isRightPanelActive ? 'translate-x-[35%]' : 'translate-x-0'}`}>
              <h1 className="text-3xl font-bold text-white mb-4">ยังไม่เป็นสมาชิก!</h1>
              <p className="text-sm font-light leading-[20px] tracking-wide mb-8">
                หากยังไม่มีบัญชีในระบบนี้ <br />กรุณาลงทะเบียนสมาชิกใหม่ก่อน
              </p>
              <button onClick={switchToSignUp} className="px-11 py-[10px] bg-transparent text-white text-xs font-bold uppercase tracking-wider rounded-full border border-white transition-colors hover:bg-white hover:text-[#141E30]">
                Sign Up
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

const FloatingInput = ({ type, placeholder, value, onChange }) => (
  <div className="relative w-full my-2 group">
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required
      className="peer w-full px-[15px] py-[12px] bg-[#f3f3f3] outline-none text-sm font-sans placeholder:font-sans"
    />
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-[#141E30] to-[#243B55] transition-all duration-300 peer-focus:w-full" />
  </div>
);