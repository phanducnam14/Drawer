# Drawer - Social Network

Mạng xã hội Drawer sử dụng **Multi-Module Maven** để quản lý cả Backend và Frontend.

## 📁 Cấu trúc dự án

```
Drawer/
├── pom.xml                     # Parent POM
├── backend/                    # Module Backend (Spring Boot)
│   ├── src/
│   ├── pom.xml
│   └── mvnw / mvnw.cmd
│
├── frontend/                   # Module Frontend (React + Vite)
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── pom.xml
│   └── dist/
│
├── .gitignore
├── README.md                   # (File này)
├── run.bat
└── run.sh
```

---

## 🚀 Chạy dự án

### Backend

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**Server chạy tại:** `http://localhost:8080`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

**Dev server chạy tại:** `http://localhost:3000`

> Chạy 2 terminal khác nhau để chạy backend và frontend cùng lúc.

---

## 🛠️ Công nghệ

### Backend
- **Java 17**
- **Spring Boot 4.0.5**
- **Spring Web**
- **Spring Data MongoDB**
- **Spring Security + JWT**
- **MongoDB**
- **Maven**

### Frontend
- **React 18**
- **Vite 5**
- **Tailwind CSS**
- **Axios**
- **React Router**
- **Context API**

---

## 📝 Build

### Build toàn bộ project
```bash
mvn clean install
```

### Build riêng backend
```bash
cd backend
mvn clean install
```

### Build riêng frontend
```bash
cd frontend
mvn clean package
```

---

## 📚 Backend - Spring Boot API

### Yêu cầu
- Java 17+
- Maven 3.8+

### Cấu trúc
```
src/
├── main/
│   ├── java/com/example/drawer/
│   │   ├── controller/        # REST controllers
│   │   ├── service/           # Business logic
│   │   ├── repository/        # Data access
│   │   ├── model/             # Entities/DTOs
│   │   ├── security/          # JWT, authentication
│   │   ├── config/            # Spring configuration
│   │   └── DrawerApplication.java
│   └── resources/
│       └── application.properties
└── test/java/...
```

### API Modules
- **Authentication**: Đăng ký, đăng nhập, JWT, BCrypt
- **User Profile**: Lấy profile, cập nhật, follow/unfollow
- **Post**: Tạo, sửa, xóa, like/unlike, bình luận
- **Search**: Tìm user, tìm bài viết
- **Admin**: Quản lý, phân quyền

---

## 📚 Frontend - React + Vite

### Yêu cầu
- Node.js 18+
- npm 9+

### Cấu trúc
```
src/
├── components/                # Reusable components
│   ├── Auth/
│   ├── Feed/
│   ├── Profile/
│   ├── Post/
│   └── Common/
├── pages/                     # Page components
│   ├── LoginPage.jsx
│   ├── HomePage.jsx
│   ├── ProfilePage.jsx
│   └── ...
├── services/                  # API services
│   └── api.js                # Axios instance
├── context/                   # Context API
│   └── AuthContext.jsx
├── App.jsx
├── main.jsx
└── index.css

public/                        # Static files
dist/                         # Build output
```

### Development
```bash
cd frontend
npm install
npm run dev          # Dev server with hot reload
npm run build        # Build production
```

---

## 📱 Features

### User
- ✅ Đăng ký, đăng nhập, đăng xuất
- ✅ Cập nhật hồ sơ (avatar, bio, fullName)
- ✅ Xem profile người dùng khác
- ✅ Follow / Unfollow

### Post
- ✅ Tạo bài viết (text + ảnh)
- ✅ Sửa / Xóa bài viết của mình
- ✅ Like / Unlike
- ✅ Bình luận
- ✅ Privacy: PUBLIC / FOLLOWERS_ONLY / PRIVATE

### Feed
- ✅ Xem news feed
- ✅ Bài từ những người đang follow
- ✅ Sắp xếp mới nhất trước
- ✅ Phân trang

### Search
- ✅ Tìm user theo username/fullName
- ✅ Tìm bài viết theo hashtag/keyword

### Admin
- ✅ Phân quyền USER / ADMIN
- ✅ Xóa bài viết vi phạm
- ✅ Xóa comment vi phạm
- ✅ Khóa / Mở khóa user

---

## 🔧 Tiện ích

### run.bat (Windows)
```bash
./run.bat
```
Menu chọn chạy backend/frontend/cả 2

### run.sh (Linux/Mac)
```bash
./run.sh
```
Menu chọn chạy backend/frontend/cả 2

---

## 📖 API Base URL

- **Development**: `http://localhost:8080/api`
- **Production**: Sẽ cập nhật

---

## 🎯 Hướng phát triển

### Phase 1 (Hiện tại)
- ✅ Setup project structure
- ✅ Maven multi-module
- [ ] Tạo Backend API core
- [ ] Tạo Frontend UI core

### Phase 2
- [ ] Real-time chat (WebSocket)
- [ ] Notification system
- [ ] Story feature
- [ ] Post report/moderation

### Phase 3
- [ ] Redis cache
- [ ] Elasticsearch
- [ ] Docker
- [ ] CI/CD pipeline

---

## 📄 License

MIT
* createdAt
* updatedAt

API:

* tạo bài viết
* lấy chi tiết bài viết
* cập nhật bài viết
* xóa bài viết
* lấy danh sách bài viết của user
* like / unlike bài viết
* lấy danh sách người like

### Comment

Thông tin comment:

* id
* postId
* authorId
* content
* createdAt
* updatedAt

API:

* thêm comment
* sửa comment
* xóa comment
* lấy danh sách comment theo post

### Feed

* lấy news feed của user hiện tại
* lấy bài từ những người đang follow
* sắp xếp mới nhất trước
* có phân trang

### Search

* tìm user theo username / fullName
* tìm bài viết theo hashtag / keyword

### Admin

* xóa bài viết vi phạm
* xóa comment vi phạm
* khóa / mở khóa user

---

## 2.2. Yêu cầu kỹ thuật Backend

Hãy sinh:

1. `pom.xml`
2. `application.yml`
3. cấu trúc thư mục project
4. model/entity MongoDB
5. DTO request/response
6. repository
7. service interface + implementation
8. controller
9. config security
10. JWT utility + filter
11. exception handling toàn cục
12. response format thống nhất:

* success
* message
* data
* timestamp

13. validation bằng Bean Validation
14. pagination với page, size, sort
15. hướng dẫn chạy backend

## 2.3. Yêu cầu thiết kế Backend

* code rõ ràng, dễ mở rộng
* tách controller / service / repository / dto / security / exception
* chỉ owner hoặc admin mới được sửa / xóa tài nguyên phù hợp
* dùng MongoDB design hợp lý
* giải thích ngắn gọn quyết định thiết kế database
* có thể chạy được sau khi cấu hình MongoDB

---

# 3. PHẦN FRONTEND

## 3.1. Yêu cầu Frontend

Hãy xây dựng giao diện cho Drawer với các màn hình:

### Authentication Pages

* Login page
* Register page

### Main Pages

* Home / News Feed
* Profile page
* Edit profile page
* User profile page
* Create post
* Post detail
* Search page
* Notifications UI cơ bản
* Admin dashboard cơ bản

### Components

* Navbar
* Sidebar
* Post card
* Comment list
* Comment item
* Like button
* Follow button
* Search bar
* User card
* Create post modal/form
* Image upload preview

---

## 3.2. Yêu cầu kỹ thuật Frontend

Sử dụng:

* React + Vite
* Tailwind CSS
* Axios để gọi API
* React Router để điều hướng
* state management bằng Context API hoặc Redux Toolkit
* lưu JWT token hợp lý
* protected routes cho user đã đăng nhập
* phân quyền route cơ bản cho ADMIN
* form validation
* loading state
* error handling
* responsive mobile + desktop

Hãy sinh:

1. cấu trúc thư mục frontend
2. cấu hình project React
3. router
4. pages
5. reusable components
6. API service layer
7. auth state management
8. form xử lý login/register
9. feed UI
10. profile UI
11. create post UI
12. search UI
13. ví dụ kết nối với backend API
14. hướng dẫn chạy frontend

---

# 4. CÁCH TRẢ KẾT QUẢ

Hãy trả lời theo thứ tự sau:

## Phần A - Backend

1. Phân tích backend architecture
2. MongoDB schema design
3. Cấu trúc thư mục backend
4. Danh sách REST API endpoint
5. Sinh code backend theo thứ tự:

   * `pom.xml`
   * `application.yml`
   * entity/model
   * dto
   * repository
   * security
   * service
   * controller
   * exception handling

## Phần B - Frontend

1. Phân tích frontend architecture
2. Cấu trúc thư mục frontend
3. Router design
4. API integration strategy
5. Sinh code frontend theo thứ tự:

   * project setup
   * folder structure
   * router
   * layout
   * pages
   * components
   * API services
   * auth state
   * styling

## Phần C - Hướng dẫn chạy

* cách chạy backend
* cách chạy frontend
* cách kết nối frontend với backend
* biến môi trường cần thiết

## Phần D - Gợi ý nâng cấp

* realtime chat với WebSocket
* notification realtime
* story
* report post
* moderation
* Redis cache
* Elasticsearch
* Docker
* CI/CD

Nếu nội dung quá dài, hãy chia thành nhiều phần và bắt đầu với:

* Backend trước
* sau đó mới đến Frontend

Tên dự án là **Drawer**.
Hãy viết code theo phong cách chuyên nghiệp, hiện đại, dễ maintain, dễ scale.
