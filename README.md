# Flycam Admin Dashboard

Trang quản trị (Admin Dashboard) cho hệ thống Flycam - Hitek Corporation, được xây dựng bằng React + Vite + TypeScript với Supabase làm backend.

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Hướng dẫn cài đặt](#hướng-dẫn-cài-đặt)
- [Cấu hình biến môi trường](#cấu-hình-biến-môi-trường)
- [Các lệnh thường dùng](#các-lệnh-thường-dùng)
- [Tính năng chính](#tính-năng-chính)

---

## Giới thiệu

**Flycam Admin Dashboard** là ứng dụng web quản trị nội bộ dành cho việc quản lý nội dung, người dùng và các chức năng hệ thống của trang Flycam. Dự án tích hợp các công nghệ hiện đại như AI (OpenAI), Email Service, YouTube API để tối ưu trải nghiệm quản trị.

### Tính năng nổi bật:
- 🔐 **Xác thực và phân quyền**: Quản lý người dùng với Supabase Auth
- 📝 **Quản lý Blog**: CRUD bài viết với Rich Text Editor (TipTap)
- 📊 **Dashboard thống kê**: Hiển thị các chỉ số quan trọng
- 🤖 **AI Assistant**: Tích hợp OpenAI để hỗ trợ tạo nội dung
- 📧 **Email Service**: Gửi email qua SMTP Hitek Mail Server
- 🎥 **YouTube Integration**: Lấy metadata video qua YouTube API

---

## Công nghệ sử dụng

### Core Technologies
- **React 18** - Thư viện UI
- **TypeScript** - Ngôn ngữ lập trình
- **Vite** - Build tool & dev server
- **React Router v6** - Routing
- **TanStack Query** - Data fetching & caching

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Component library (Radix UI + Tailwind)
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Backend & Database
- **Supabase** - Backend as a Service (PostgreSQL, Auth, Storage)
- **Supabase Edge Functions** - Serverless functions

### Third-party Integrations
- **OpenAI API** - AI text generation
- **YouTube Data API v3** - Video metadata
- **SendGrid** - Email service (optional)
- **SMTP** - Email server (Hitek Mail Server)

### Code Editor
- **TipTap** - Rich text editor
- **React Quill** - Alternative WYSIWYG editor

---

## Cấu trúc dự án

```
flycam-admin/
├── public/                      # Thư mục chứa tài nguyên tĩnh (static assets)
│   │                           # Các file trong đây được serve trực tiếp, không qua build process
│   ├── documents/              # Thư mục chứa các file tài liệu PDF, DOCX, v.v.
│   ├── favicon.ico             # Icon hiển thị trên tab trình duyệt
│   └── robots.txt              # File hướng dẫn search engine crawlers (Google, Bing) cách index trang
│
├── src/                         # Thư mục mã nguồn chính của ứng dụng
│   │
│   ├── assets/                 # Thư mục chứa tài nguyên tĩnh (hình ảnh, fonts, icons)
│   │   └── logo-flycam-hitek.png  # Logo công ty Hitek Flycam
│   │
│   ├── components/             # Thư mục chứa tất cả React components
│   │   │
│   │   ├── admin/             # Components dành riêng cho phần quản trị admin
│   │   │   ├── blogmanagement/   # Components liên quan đến quản lý blog
│   │   │   │                     # Bao gồm: form tạo/sửa bài, table danh sách, nút delete, v.v.
│   │   │   ├── dashboard/        # Components cho trang Dashboard
│   │   │   │                     # Bao gồm: thẻ thống kê, biểu đồ, danh sách bài viết gần đây
│   │   │   └── ...              # Các components admin khác
│   │   │
│   │   └── ui/                # Components UI tái sử dụng (dựa trên shadcn/ui)
│   │                           # Bao gồm: Button, Input, Dialog, Toast, Card, v.v.
│   │
│   ├── pages/                  # Thư mục chứa các trang (page components)
│   │   │                       # Mỗi page tương ứng với một route trong ứng dụng
│   │   ├── admin/             # Các trang quản trị
│   │   │                       # VD: Dashboard.tsx, BlogManagement.tsx, UserManagement.tsx
│   │   └── NotFound.tsx       # Trang hiển thị lỗi 404 khi không tìm thấy route
│   │
│   ├── services/               # Thư mục chứa logic giao tiếp với API và backend
│   │   │
│   │   ├── auth.service.ts    # Service xử lý xác thực người dùng
│   │   │                       # Chức năng: login, logout, register, resetPassword
│   │   │
│   │   ├── blog.service.ts    # Service xử lý CRUD bài viết blog
│   │   │                       # Chức năng: tạo, đọc, cập nhật, xóa bài viết
│   │   │                       # Tương tác với Supabase database
│   │   │
│   │   ├── openai.service.ts  # Service tích hợp OpenAI API
│   │   │                       # Chức năng: tạo nội dung AI, tóm tắt văn bản, dịch ngôn ngữ
│   │   │
│   │   └── supabase.ts        # Khởi tạo Supabase client
│   │                           # Dùng để kết nối với Supabase backend
│   │
│   ├── contexts/               # Thư mục chứa React Context providers
│   │   │                       # Dùng để quản lý state toàn cục trong ứng dụng
│   │   │
│   │   └── AuthContext.tsx    # Context quản lý trạng thái xác thực
│   │                           # Lưu thông tin user đang đăng nhập, kiểm tra quyền truy cập
│   │
│   ├── hooks/                  # Thư mục chứa custom React hooks
│   │   │                       # Hooks là logic tái sử dụng trong components
│   │   │
│   │   ├── use-mobile.tsx     # Hook kiểm tra xem đang dùng thiết bị mobile hay không
│   │   │                       # Trả về true/false để responsive UI
│   │   │
│   │   └── use-toast.ts       # Hook hiển thị thông báo toast (popup nhỏ)
│   │                           # Dùng để thông báo thành công, lỗi, cảnh báo
│   │
│   ├── types/                  # Thư mục chứa định nghĩa kiểu dữ liệu TypeScript
│   │   │                       # Giúp code type-safe, tránh lỗi runtime
│   │   │
│   │   ├── blog.ts            # Định nghĩa kiểu dữ liệu cho Blog
│   │   │                       # VD: interface Blog { id, title, content, author, createdAt }
│   │   │
│   │   ├── user.ts            # Định nghĩa kiểu dữ liệu cho User
│   │   │                       # VD: interface User { id, email, role, name }
│   │   │
│   │   └── index.ts           # File export tổng hợp tất cả types
│   │
│   ├── utils/                  # Thư mục chứa các hàm tiện ích (utility functions)
│   │   │                       # Các hàm helper dùng chung trong toàn ứng dụng
│   │   │
│   │   └── constants.ts       # File chứa các hằng số toàn cục
│   │                           # VD: API_URL, MAX_FILE_SIZE, DEFAULT_PAGE_SIZE
│   │
│   ├── lib/                    # Thư mục cấu hình và khởi tạo thư viện bên thứ 3
│   │   │
│   │   ├── supabase.js        # Cấu hình kết nối Supabase
│   │   │                       # Khởi tạo client với URL và API key
│   │   │
│   │   └── utils.ts           # Các hàm helper chung
│   │                           # VD: formatDate, slugify, truncateText
│   │
│   ├── App.tsx                 # Component gốc của ứng dụng
│   │                           # Chứa routing, layout chung, providers
│   │
│   ├── main.tsx                # File entry point - điểm khởi đầu ứng dụng
│   │                           # Render App component vào DOM
│   │
│   └── index.css               # File CSS toàn cục
│                               # Chứa Tailwind directives, reset CSS, custom styles
│
├── supabase/                   # Thư mục cấu hình Supabase
│   │
│   ├── config.toml            # File cấu hình Supabase CLI
│   │                           # Thiết lập project ID, database URL, v.v.
│   │
│   └── functions/             # Thư mục chứa Supabase Edge Functions
│       │                       # Edge Functions là serverless functions chạy trên Deno
│       │
│       └── youtube-metadata/  # Function lấy metadata từ YouTube API
│                               # Input: YouTube video ID
│                               # Output: title, description, thumbnail, view count
│
├── package.json                # File quản lý dependencies và scripts
│                               # Liệt kê các thư viện cần thiết, lệnh npm run
│
├── vite.config.ts              # File cấu hình Vite (build tool)
│                               # Thiết lập plugins, alias, proxy, optimization
│
├── tailwind.config.ts          # File cấu hình Tailwind CSS
│                               # Custom theme, colors, spacing, breakpoints
│
├── tsconfig.json               # File cấu hình TypeScript compiler
│                               # Thiết lập strict mode, path aliases, target ES version
│
└── README.md                   # File tài liệu hướng dẫn dự án
                                # Hướng dẫn cài đặt, sử dụng, deploy
```

### Giải thích chi tiết các thư mục chính:

#### 📁 `public/` - Tài nguyên tĩnh
Chứa các file được serve trực tiếp mà không qua quá trình build. URL truy cập: `/filename.ext`

#### 📁 `src/components/` - React Components
- **admin/**: Components cho phần quản trị (chỉ admin mới thấy)
- **ui/**: Components UI tái sử dụng ở nhiều nơi (Button, Input, Dialog, v.v.)

#### 📁 `src/pages/` - Trang (Routes)
Mỗi file trong đây tương ứng với một URL route trong ứng dụng.

#### 📁 `src/services/` - Lớp Service (API Layer)
Xử lý tất cả logic giao tiếp với backend, API bên ngoài. Tách biệt logic business với UI.

#### 📁 `src/contexts/` - Global State Management
Quản lý state toàn cục bằng React Context API (thay vì Redux).

#### 📁 `src/hooks/` - Custom Hooks
Logic tái sử dụng được, giúp components gọn gàng hơn.

#### 📁 `src/types/` - TypeScript Types
Định nghĩa kiểu dữ liệu, giúp code an toàn hơn, tránh bug.

#### 📁 `supabase/functions/` - Serverless Functions
Code chạy phía server, xử lý logic nhạy cảm (ví dụ: gọi API có secret key).

---

## Hướng dẫn cài đặt

### Yêu cầu hệ thống
- **Node.js**: >= 18.x
- **npm** hoặc **yarn** hoặc **bun**
- **Git**

### Các bước cài đặt

#### 1. Clone repository

```bash
git clone git@gitlab.com:hitekitcorp/hitek-flycam-admin.git
cd hitek-flycam-admin
```

#### 2. Checkout branch `flycam-admin`

```bash
git checkout flycam-admin
```

#### 3. Cài đặt dependencies

```bash
npm install
```

Hoặc sử dụng yarn:
```bash
yarn install
```

Hoặc sử dụng bun (nhanh hơn):
```bash
bun install
```

#### 4. Cấu hình biến môi trường

Tạo file `.env` ở thư mục gốc và copy nội dung từ phần [Cấu hình biến môi trường](#cấu-hình-biến-môi-trường) bên dưới.

#### 5. Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: `http://localhost:5173` (hoặc port khác nếu 5173 đã được sử dụng)

---

## Cấu hình biến môi trường

Tạo file `.env` trong thư mục gốc của dự án với nội dung sau:

```env
# ========================================
# SUPABASE CONFIGURATION
# ========================================
# URL của Supabase project - địa chỉ backend API
VITE_SUPABASE_URL=your-supabase-project-url

# Anon Key - Public API key cho Supabase (an toàn khi public)
# Dùng để xác thực request từ client, kết hợp với Row Level Security (RLS)
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key


# ========================================
# SMTP EMAIL CONFIGURATION (HITEK MAIL SERVER)
# ========================================
# Địa chỉ mail server của Hitek
SMTP_HOST=your-smtp-host

# Port SMTP - 465 (SSL) hoặc 587 (TLS)
# 465: SMTP over SSL (kết nối mã hóa ngay từ đầu)
# 587: SMTP với STARTTLS (nâng cấp kết nối thường thành mã hóa)
SMTP_PORT=465

# Tài khoản email dùng để gửi mail
SMTP_USER=your-email@domain.com

# Mật khẩu email - QUAN TRỌNG: Không commit file này lên Git!
SMTP_PASS=your-email-password

# Email người gửi (From address)
SMTP_FROM=your-email@domain.com

# Tên hiển thị của người gửi
SMTP_FROM_NAME=Your Name

# Bật SSL/TLS - true nếu dùng port 465, false nếu dùng 587
SMTP_SECURE=true


# ========================================
# YOUTUBE DATA API v3
# ========================================
# API key để lấy metadata của video YouTube (title, description, thumbnail, etc.)
# Tạo tại: https://console.cloud.google.com/apis/credentials
YOUTUBE_API_KEY=your-youtube-api-key


# ========================================
# OPENAI API CONFIGURATION
# ========================================
# API key của OpenAI - dùng cho tính năng AI Assistant (GPT-4, GPT-3.5)
# Hỗ trợ tạo nội dung blog, tóm tắt, dịch ngôn ngữ, etc.
# Lấy tại: https://platform.openai.com/api-keys
# QUAN TRỌNG: Đây là khóa bí mật, KHÔNG BAO GIỜ commit lên Git!
VITE_OPENAI_API_KEY=your-openai-api-key
```

### Giải thích chi tiết các biến môi trường:

#### 1. **SUPABASE Configuration**

| Biến | Mô tả | Bắt buộc |
|------|-------|----------|
| `VITE_SUPABASE_URL` | URL endpoint của Supabase project. Đây là địa chỉ API backend để kết nối với database, auth, storage. | ✅ Có |
| `VITE_SUPABASE_ANON_KEY` | Public API key (anon/anonymous key). Key này an toàn để public vì Supabase sử dụng Row Level Security (RLS) để bảo vệ dữ liệu. | ✅ Có |

**Lưu ý**: Prefix `VITE_` cho phép Vite expose biến môi trường này ra client-side code.

---

#### 2. **SMTP Email Configuration**

| Biến | Mô tả | Bắt buộc |
|------|-------|----------|
| `SMTP_HOST` | Địa chỉ mail server (ở đây là mail server nội bộ của Hitek). | ✅ Có |
| `SMTP_PORT` | Port kết nối SMTP:<br>- `465`: SSL (mã hóa ngay từ đầu)<br>- `587`: TLS (STARTTLS - nâng cấp kết nối) | ✅ Có |
| `SMTP_USER` | Username/email dùng để đăng nhập SMTP server. | ✅ Có |
| `SMTP_PASS` | Mật khẩu email. **QUAN TRỌNG**: Không commit lên Git! | ✅ Có |
| `SMTP_FROM` | Địa chỉ email người gửi (From address). | ✅ Có |
| `SMTP_FROM_NAME` | Tên hiển thị của người gửi (ví dụ: "Hitek Flycam Support"). | ❌ Không |
| `SMTP_SECURE` | `true` nếu dùng SSL (port 465), `false` nếu dùng TLS (port 587). | ✅ Có |

**Mục đích**: Gửi email thông báo, reset password, xác nhận đăng ký, etc.

---

#### 3. **YouTube Data API v3**

| Biến | Mô tả | Bắt buộc |
|------|-------|----------|
| `YOUTUBE_API_KEY` | API key để truy cập YouTube Data API v3. Dùng để lấy metadata của video (title, description, thumbnail, view count, etc.). | ⚠️ Tùy tính năng |

**Cách lấy YouTube API Key**:
1. Truy cập [Google Cloud Console](https://console.cloud.google.com/)
2. Tạo project mới hoặc chọn project hiện có
3. Enable **YouTube Data API v3**
4. Tạo credentials (API Key)
5. Copy API key và paste vào `.env`

**Quota**: YouTube API có giới hạn 10,000 units/ngày (free tier).

---

#### 4. **OpenAI API Configuration**

| Biến | Mô tả | Bắt buộc |
|------|-------|----------|
| `VITE_OPENAI_API_KEY` | API key của OpenAI để sử dụng GPT models (GPT-4, GPT-3.5-turbo). Hỗ trợ tính năng AI tạo nội dung blog, tóm tắt, dịch thuật, etc. | ⚠️ Tùy tính năng |

**Cách lấy OpenAI API Key**:
1. Truy cập [OpenAI Platform](https://platform.openai.com/)
2. Đăng nhập/Đăng ký tài khoản
3. Vào [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy key và paste vào `.env`

**Chi phí**: OpenAI API tính phí theo usage (pay-as-you-go). Nên set billing limits để tránh overspending.

**Bảo mật**:
- **KHÔNG BAO GIỜ** commit file `.env` lên Git
- Key có prefix `sk-proj-` là project key, `sk-` là user key
- Nếu key bị lộ, revoke ngay và tạo key mới

---

### Quan trọng về bảo mật:

1. **Thêm `.env` vào `.gitignore`**:
```gitignore
# Environment variables
.env
.env.local
.env.production
```

2. **Không hardcode API keys** vào source code

3. **Rotate keys định kỳ** (3-6 tháng/lần)

4. **Sử dụng environment-specific configs**:
- `.env.development` - Development
- `.env.production` - Production
- `.env.staging` - Staging

---

## Các lệnh thường dùng

```bash
# Chạy development server
npm run dev

# Build production
npm run build

# Build cho môi trường development
npm run build:dev

# Preview production build
npm run preview

# Chạy linter
npm run lint

# Deploy lên GitHub Pages
npm run deploy
```

---

## Tính năng chính

### 1. Quản lý Blog
- Tạo, sửa, xóa bài viết
- Rich Text Editor với TipTap
- Upload ảnh lên Supabase Storage
- Tự động tạo nội dung bằng AI (OpenAI)

### 2. Dashboard
- Thống kê tổng quan (posts, users, views)
- Biểu đồ phân tích
- Danh sách bài viết mới nhất

### 3. Xác thực & Phân quyền
- Đăng nhập/Đăng xuất
- Bảo vệ routes (Private Routes)
- Quản lý session với Supabase Auth

### 4. Tích hợp AI
- Gợi ý nội dung blog
- Tóm tắt văn bản
- Dịch ngôn ngữ

### 5. Email Service
- Gửi email thông báo
- Reset password
- Welcome email

---

## Deployment

Dự án được cấu hình để deploy lên:
- **GitHub Pages**: `npm run deploy`
- **Vercel/Netlify**: Push code lên Git và auto deploy
- **Production URL**: `https://flycam.hitek.com.vn`

---

## Liên hệ & Hỗ trợ

- **Email**: support-vibecoding@hitek.com.vn
- **Website**: [Hitek Corporation](https://hitek.com.vn)
- **GitLab**: [Hitek Flycam Admin](https://gitlab.com/hitekitcorp/hitek-flycam-admin)

---

## License

© 2025 Hitek Corporation. All rights reserved.
