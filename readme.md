Bạn là một Senior Software Architect và Full Stack Developer.

Hãy thiết kế và sinh code cho dự án mạng xã hội tên **Drawer**, chia thành **2 phần riêng biệt: Backend và Frontend**.

Công nghệ chính:

## Backend

* Java 17
* Spring Boot
* Spring Web
* Spring Data MongoDB
* Spring Security + JWT
* MongoDB
* Maven
* RESTful API
* Clean Architecture / layered architecture

## Frontend

* ReactJS
* Vite
* JavaScript hoặc TypeScript
* Tailwind CSS
* Axios
* React Router
* Context API hoặc Redux Toolkit
* Giao diện hiện đại, responsive, giống phong cách mạng xã hội

---

# 1. Tổng quan dự án

Xây dựng mạng xã hội tên **Drawer**, nơi người dùng có thể:

* đăng ký, đăng nhập, đăng xuất
* cập nhật hồ sơ cá nhân
* đăng bài viết
* sửa / xóa bài viết của mình
* like / unlike bài viết
* bình luận bài viết
* follow / unfollow người dùng
* xem news feed
* tìm kiếm user và bài viết
* upload avatar và ảnh bài viết
* có phân quyền USER / ADMIN

---

# 2. PHẦN BACKEND

## 2.1. Yêu cầu Backend

Hãy xây dựng hệ thống REST API cho Drawer với các module:

### Authentication

* đăng ký
* đăng nhập
* JWT access token
* BCrypt password
* xác thực và phân quyền bằng Spring Security

### User Profile

Thông tin user gồm:

* id
* username
* email
* password
* fullName
* bio
* avatarUrl
* followersCount
* followingCount
* roles
* createdAt
* updatedAt
* accountLocked

API:

* lấy profile của tôi
* cập nhật profile
* xem profile user khác
* follow / unfollow user khác

### Post

Thông tin bài viết:

* id
* authorId
* content
* imageUrls
* hashtags
* likeCount
* commentCount
* privacy: PUBLIC / FOLLOWERS_ONLY / PRIVATE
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
