import { BlogPost } from '@/types'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { User, Calendar, Eye } from 'lucide-react'
import { BlogTableRow } from '@/components/admin/blogmanagement/BlogTableRow'

interface BlogTableProps {
  posts: BlogPost[]
  onImagePreview: (url: string, name: string) => void
  onToggleStatus: (post: BlogPost) => void
  onEdit: (post: BlogPost) => void
  onPreview: (post: BlogPost) => void
  onToggleVisibility: (post: BlogPost) => void
  onDownloadImage: (url: string, filename: string) => void
  onDelete: (id: string) => void
  getCategoryBadgeColor: (category: string) => string
}

export function BlogTable({
  posts,
  onImagePreview,
  onToggleStatus,
  onEdit,
  onPreview,
  onToggleVisibility,
  onDownloadImage,
  onDelete,
  getCategoryBadgeColor
}: BlogTableProps) {
  return (
    <Card className="bg-white border-gray-300 shadow-sm">
      <CardHeader className="bg-white border-b border-gray-300 pb-4">
        <CardTitle className="text-black text-xl font-semibold">Danh sách bài viết</CardTitle>
        <CardDescription className="text-gray-600 text-sm mt-1">
          {posts.length} bài viết
        </CardDescription>
      </CardHeader>
      <CardContent className="bg-white pt-6">
        <div className="rounded-lg border border-gray-300 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50 hover:bg-gray-50">
                <TableHead className="w-[300px] font-semibold text-gray-700">Bài viết</TableHead>
                <TableHead className="font-semibold text-gray-700">Danh mục</TableHead>
                <TableHead className="font-semibold text-gray-700">Tác giả</TableHead>
                <TableHead className="font-semibold text-gray-700">Trạng thái</TableHead>
                <TableHead className="font-semibold text-gray-700">Ngày đăng</TableHead>
                <TableHead className="text-right font-semibold text-gray-700">Thao tác</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                    Không tìm thấy bài viết nào
                  </TableCell>
                </TableRow>
              ) : (
                posts.map((post) => (
                  <BlogTableRow
                    key={post.id}
                    post={post}
                    onImagePreview={onImagePreview}
                    onToggleStatus={onToggleStatus}
                    onEdit={onEdit}
                    onPreview={onPreview}
                    onToggleVisibility={onToggleVisibility}
                    onDownloadImage={onDownloadImage}
                    onDelete={onDelete}
                    getCategoryBadgeColor={getCategoryBadgeColor}
                  />
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}