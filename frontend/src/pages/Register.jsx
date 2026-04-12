import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import authAPI from '../services/authService';
import logo from '../assets/logo.png';

function Register() {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: ''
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

    // Validate
    if (!formData.email || !formData.username || !formData.dateOfBirth || !formData.password || !formData.confirmPassword) {
      setError('Vui lòng điền tất cả các trường');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Mật khẩu không khớp');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Mật khẩu phải ít nhất 6 ký tự');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.signup({
        email: formData.email,
        username: formData.username,
        dateOfBirth: formData.dateOfBirth,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });

      if (response.success) {
        authAPI.setUser({
          userId: response.userId,
          email: response.email,
          username: response.username
        });
        navigate('/dashboard');
      } else {
        setError(response.message || 'Đăng ký thất bại');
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
        
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '24px',
          textAlign: 'center',
          textShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}>
          Drawer
        </h1>
        
        <p style={{
          fontSize: '28px',
          textAlign: 'center',
          fontStyle: 'italic',
          marginBottom: '16px',
          color: '#e0f2fe',
          textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          "Nơi lưu giữ kỉ niệm"
        </p>
        
        <p style={{
          fontSize: '18px',
          textAlign: 'center',
          color: '#cffafe'
        }}>
          Lưu giữ những khoảnh khắc đáng nhớ cùng bạn bè
        </p>
      </div>

      {/* Right side - Register Form */}
      <div style={{
        flex: 1,
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px',
        overflowY: 'auto'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <h2 style={{
            textAlign: 'center',
            fontSize: '28px',
            fontWeight: 'bold',
            color: '#1f2937',
            marginBottom: '32px'
          }}>
            Đăng ký tài khoản
          </h2>

          <form style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={handleSubmit}>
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
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '6px'
              }}>
                Email
              </label>
              <input
                type="email"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '6px'
              }}>
                Tên người dùng
              </label>
              <input
                type="text"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Tên người dùng"
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '6px'
              }}>
                Ngày sinh
              </label>
              <input
                type="date"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '6px'
              }}>
                Mật khẩu
              </label>
              <input
                type="password"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Mật khẩu"
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <div>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '6px'
              }}>
                Xác nhận mật khẩu
              </label>
              <input
                type="password"
                required
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Xác nhận mật khẩu"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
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
                opacity: loading ? 0.5 : 1,
                marginTop: '8px'
              }}
            >
              {loading ? 'Đang đăng ký...' : 'Đăng ký'}
            </button>

            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '14px', color: '#4b5563' }}>
                Đã có tài khoản?{' '}
                <Link to="/login" style={{
                  fontWeight: '500',
                  color: '#06b6d4',
                  textDecoration: 'none'
                }}>
                  Đăng nhập
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;