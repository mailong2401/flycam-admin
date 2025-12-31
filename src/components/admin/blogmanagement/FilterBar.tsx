import { Search, Filter, ArrowUpDown } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

interface FilterBarProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  categoryFilter: string
  onCategoryFilterChange: (value: string) => void
  statusFilter: string
  onStatusFilterChange: (value: string) => void
  sortBy: 'date' | 'title' | 'author'
  onSortByChange: (value: 'date' | 'title' | 'author') => void
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortByChange
}: FilterBarProps) {
  return (
    <Card className="bg-white">
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Tìm kiếm bài viết..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 bg-white text-black"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
              <SelectTrigger className="w-[180px] bg-white text-black focus:ring-0 focus:ring-offset-0 border-gray-300">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Danh mục" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="all" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Tất cả danh mục</SelectItem>
                <SelectItem value="Tin tức" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Tin tức</SelectItem>
                <SelectItem value="Hướng dẫn" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Hướng dẫn</SelectItem>
                <SelectItem value="Review" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Review</SelectItem>
                <SelectItem value="Công nghệ" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Công nghệ</SelectItem>
                <SelectItem value="Sản phẩm" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Sản phẩm</SelectItem>
                <SelectItem value="Pháp lý" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Pháp lý</SelectItem>
                <SelectItem value="Nhiếp ảnh" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Nhiếp ảnh</SelectItem>
                <SelectItem value="Bảo trì" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Bảo trì</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
              <SelectTrigger className="w-[180px] bg-white text-black focus:ring-0 focus:ring-offset-0 border-gray-300">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="all" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Tất cả trạng thái</SelectItem>
                <SelectItem value="published" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Đã xuất bản</SelectItem>
                <SelectItem value="draft" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Bản nháp</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={onSortByChange}>
              <SelectTrigger className="w-[180px] bg-white text-black focus:ring-0 focus:ring-offset-0 border-gray-300">
                <ArrowUpDown className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sắp xếp" />
              </SelectTrigger>
              <SelectContent className="bg-white">
                <SelectItem value="date" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Ngày đăng</SelectItem>
                <SelectItem value="title" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Tiêu đề</SelectItem>
                <SelectItem value="author" className="text-black data-[highlighted]:bg-red-600 data-[highlighted]:text-white">Tác giả</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}