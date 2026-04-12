import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authAPI from '../services/authService';
import logo from '../assets/logo.png';

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: 'Bạn',
      avatar: '👤',
      image: '🖼️',
      caption: 'Kỉ niệm đẹp cùng bạn bè',
      likes: 12,
      comments: 3,
      timestamp: '2 giờ trước'
    },
    {
      id: 2,
      author: 'Bạn',
      avatar: '👤',
      image: '📷',
      caption: 'Những khoảnh khắc quý giá',
      likes: 8,
      comments: 1,
      timestamp: '5 giờ trước'
    },
    {
      id: 3,
      author: 'Bạn',
      avatar: '👤',
      image: '🎞️',
      caption: 'Lưu giữ mỗi khoảnh khắc',
      likes: 15,
      comments: 5,
      timestamp: '1 ngày trước'
    }
  ]);
  const [likedPosts, setLikedPosts] = useState({});

  useEffect(() => {
    const currentUser = authAPI.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  const handleLogout = () => {
    authAPI.logout();
    navigate('/login');
  };

  const handleLike = (postId) => {
    setLikedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  if (!user) {
    return null;
  }

  return (
    <div style={{ backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Navbar */}
      <nav style={{
        backgroundColor: 'white',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '64px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img 
              src={logo} 
              alt="Drawer Logo" 
              style={{
                width: '120px',
                height: '80px',
                objectFit: 'contain',
                display: 'flex',
                alignItems: 'center'
              }}
            />
            <h1 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #06b6d4, #0891b2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              lineHeight: '1.2',
              margin: '0',
              padding: '0',
              display: 'flex',
              alignItems: 'center',
              height: '40px'
            }}>
              Drawer
            </h1>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* User info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginRight: '16px' }}>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '14px', fontWeight: '500', color: '#374151' }}>{user.username}</p>
                <p style={{ fontSize: '12px', color: '#9ca3af' }}>{user.email}</p>
              </div>
              <div style={{
                width: '40px',
                height: '40px',
                background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold'
              }}>
                {user.username?.charAt(0).toUpperCase() || 'U'}
              </div>
            </div>
            
            {/* Logout button */}
            <button
              onClick={() => setShowLogoutConfirm(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 16px',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
            >
              <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              Đăng xuất
            </button>
          </div>
        </div>
      </nav>

      {/* Main Feed Container */}
      <div style={{
        maxWidth: '500px',
        margin: '0 auto',
        paddingTop: '16px',
        paddingBottom: '32px'
      }}>
        {/* Stories/User Section */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px',
          borderBottom: '1px solid #e5e5e5'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '24px',
              flexShrink: 0
            }}>
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                {user?.username}
              </h3>
              <p style={{ margin: 0, fontSize: '12px', color: '#9ca3af' }}>
                {user?.email}
              </p>
            </div>
          </div>
        </div>

        {/* Posts Feed */}
        {posts.length === 0 ? (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '40px 24px',
            textAlign: 'center'
          }}>
            <p style={{ color: '#9ca3af', fontSize: '14px', margin: 0 }}>
              Chưa có bài viết nào. Hãy bắt đầu chia sẻ kỉ niệm của bạn!
            </p>
          </div>
        ) : (
          posts.map(post => (
            <div key={post.id} style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              marginBottom: '16px',
              overflow: 'hidden',
              borderBottom: '1px solid #e5e5e5'
            }}>
              {/* Post Header */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '18px'
                }}>
                  {post.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#1f2937' }}>
                    {post.author}
                  </p>
                  <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#9ca3af' }}>
                    {post.timestamp}
                  </p>
                </div>
              </div>

              {/* Post Image */}
              <div style={{
                backgroundColor: '#f3f4f6',
                aspectRatio: '1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '80px',
                borderTop: '1px solid #e5e5e5',
                borderBottom: '1px solid #e5e5e5'
              }}>
                {post.image}
              </div>

              {/* Post Actions */}
              <div style={{
                display: 'flex',
                gap: '8px',
                padding: '12px 16px'
              }}>
                <button
                  onClick={() => handleLike(post.id)}
                  style={{
                    backgroundColor: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '20px',
                    padding: 0
                  }}
                >
                  {likedPosts[post.id] ? '❤️' : '🤍'}
                </button>
                <button style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  padding: 0
                }}>
                  💬
                </button>
                <button style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '20px',
                  padding: 0,
                  marginLeft: 'auto'
                }}>
                  📤
                </button>
              </div>

              {/* Post Stats */}
              <div style={{
                padding: '0 16px'
              }}>
                <p style={{
                  margin: '0 0 8px 0',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>
                  {likedPosts[post.id] ? post.likes + 1 : post.likes} lượt thích
                </p>
              </div>

              {/* Post Caption */}
              <div style={{
                padding: '0 16px 12px 16px'
              }}>
                <p style={{
                  margin: 0,
                  fontSize: '14px',
                  color: '#1f2937',
                  lineHeight: '1.4'
                }}>
                  <span style={{ fontWeight: '600', marginRight: '4px' }}>{post.author}</span>
                  {post.caption}
                </p>
              </div>

              {/* Comments Preview */}
              <div style={{
                padding: '0 16px 12px 16px'
              }}>
                <button style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#9ca3af',
                  fontSize: '12px',
                  cursor: 'pointer',
                  padding: 0
                }}>
                  Xem tất cả {post.comments} bình luận
                </button>
              </div>

              {/* Add Comment */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px 12px 16px',
                borderTop: '1px solid #e5e5e5'
              }}>
                <input
                  type="text"
                  placeholder="Nhập bình luận..."
                  style={{
                    flex: 1,
                    backgroundColor: '#f5f5f5',
                    border: '1px solid #e5e5e5',
                    borderRadius: '4px',
                    padding: '8px 12px',
                    fontSize: '12px',
                    fontFamily: 'inherit',
                    outline: 'none'
                  }}
                />
                <button style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: '#06b6d4',
                  fontSize: '12px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  padding: 0
                }}>
                  Đăng
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50,
          padding: '16px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
            maxWidth: '448px',
            width: '100%',
            padding: '24px'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#fee2e2',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <svg style={{ width: '32px', height: '32px', color: '#dc2626' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                </svg>
              </div>
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: 'bold',
              textAlign: 'center',
              color: '#1f2937',
              marginBottom: '8px'
            }}>
              Xác nhận đăng xuất
            </h3>
            <p style={{
              color: '#4b5563',
              textAlign: 'center',
              marginBottom: '24px'
            }}>
              Bạn có chắc chắn muốn đăng xuất khỏi Drawer?
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={() => setShowLogoutConfirm(false)}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  color: '#374151',
                  backgroundColor: 'white',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
              >
                Hủy
              </button>
              <button
                onClick={handleLogout}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  backgroundColor: '#dc2626',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;