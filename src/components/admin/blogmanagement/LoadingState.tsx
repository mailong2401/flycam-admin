export function LoadingState() {
  return (
    <div className="flex items-center justify-center min-h-[400px] bg-white">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-black">Đang tải bài viết...</p>
      </div>
    </div>
  )
}