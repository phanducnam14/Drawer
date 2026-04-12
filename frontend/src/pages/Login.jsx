import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authAPI from '../services/authService';
import logo from '../assets/logo.png';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!formData.email || !formData.password) {
      setError('Vui lòng điền tất cả các trường');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.login(formData);
      
      if (response.success) {
        authAPI.setUser({
          userId: response.userId,
          email: response.email,
          username: response.username
        });
        navigate('/dashboard');
      } else {
        setError(response.message || 'Đăng nhập thất bại');
      }
    } catch (err) {
      setError('Lỗi kết nối đến server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Left side - Branding */}
      <div style={{
        flex: 1,
        background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white',
        padding: '48px'
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '32px' }}>
          <img 
            src={logo} 
            alt="Drawer Logo" 
            style={{
              width: '200px',
              height: '200px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 20px 25px rgba(0, 0, 0, 0.1))'
            }}
          />
        </div>
        
        {/* Tên web */}
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '24px',
          textAlign: 'center',
          textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          Drawer
        </h1>
        
        {/* Slogan chính */}
        <p style={{
          fontSize: '28px',
          textAlign: 'center',
          fontStyle: 'italic',
          marginBottom: '16px',
          color: '#e0e7ff',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          "Nơi lưu giữ kỉ niệm"
        </p>
        
        {/* Slogan phụ */}
        <p style={{
          fontSize: '18px',
          textAlign: 'center',
          color: '#bfdbfe'
        }}>
          Lưu giữ những khoảnh khắc đáng nhớ cùng bạn bè
        </p>
      </div>

      {/* Right side - Login Form */}
      <div style={{
        flex: 1,
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{
              textAlign: 'center',
              fontSize: '28px',
              fontWeight: 'bold',
              color: '#1f2937',
              marginBottom: '32px'
            }}>
              Đăng nhập
            </h2>
          </div>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }} onSubmit={handleSubmit}>
            {error && (
              <div style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '6px',
                padding: '16px'
              }}>
                <p style={{
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#991b1b'
                }}>
                  {error}
                </p>
              </div>
            )}

            <div>
              <label htmlFor="email" style={{ display: 'none' }}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px 6px 0 0',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password" style={{ display: 'none' }}>
                Mật khẩu
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '0 0 6px 6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Mật khẩu"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: loading ? '#22d3ee' : '#06b6d4',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                opacity: loading ? 0.5 : 1
              }}
            >
              {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
            </button>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '14px', color: '#4b5563' }}>
                Chưa có tài khoản?{' '}
                <Link to="/register" style={{
                  fontWeight: '500',
                  color: '#06b6d4',
                  textDecoration: 'none'
                }}>
                  Đăng ký ngay
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;