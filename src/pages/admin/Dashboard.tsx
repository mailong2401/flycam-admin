import { useAuth } from "@/contexts/AuthContext"
import Sidebar from "@/components/admin/Sidebar"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { LogOut, Plus } from "lucide-react"
import BlogManagement from "./BlogManagement"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      toast({
        title: "Đã đăng xuất",
        description: "Bạn đã đăng xuất thành công",
      })
      setTimeout(() => {
        window.location.href = '/admin/login'
      }, 1000)
    } catch (error) {
      toast({
        title: "Lỗi đăng xuất",
        description: "Đã xảy ra lỗi khi đăng xuất",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />

      <main className="lg:pl-64">
        <div className="p-6 bg-white">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 pb-6 border-b border-gray-200">
            <div>
              <h1 className="text-3xl font-bold text-black mb-3">
                Dashboard Quản lý Blog
              </h1>
              <div className="flex items-center gap-3">
                <p className="text-gray-600">
                  Xin chào, <span className="font-semibold text-black">{user?.email}</span>
                </p>
                <span className="text-xs px-3 py-1 bg-red-500 text-white rounded-full font-medium">
                  Quản trị viên
                </span>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Cập nhật lúc: {new Date().toLocaleString('vi-VN', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => navigate('/admin/blog/new')}
                className="gap-2 bg-red-500 hover:bg-red-600 text-white shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Tạo bài viết mới
              </Button>
              <Button onClick={handleLogout} variant="outline" className="gap-2 bg-transparent border-gray-300 hover:bg-transparent hover:text-red-600 hover:border-red-300 shadow-sm text-black">
                <LogOut className="h-4 w-4" />
                Đăng xuất
              </Button>
            </div>
          </div>

          {/* Blog Management */}
          <BlogManagement />
        </div>
      </main>
    </div>
  )
}
