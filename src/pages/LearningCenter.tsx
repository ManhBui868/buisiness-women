import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { BookOpen, Camera, PenTool, ShoppingBag, Facebook } from "lucide-react";

export default function LearningCenter() {
  const guides = [
    {
      title: "Cách chụp ảnh sản phẩm đẹp",
      icon: Camera,
      color: "text-purple-600 bg-purple-100",
      tips: [
        "Sử dụng ánh sáng tự nhiên (gần cửa sổ)",
        "Lau sạch camera điện thoại trước khi chụp",
        "Sử dụng phông nền đơn giản, sáng màu",
        "Chụp từ nhiều góc độ khác nhau",
        "Chụp ảnh sản phẩm khi đang được sử dụng",
      ],
    },
    {
      title: "Viết nội dung thu hút",
      icon: PenTool,
      color: "text-pink-600 bg-pink-100",
      tips: [
        "Bắt đầu bằng một câu hỏi hoặc lời khẳng định",
        "Tập trung vào lợi ích thay vì chỉ liệt kê tính năng",
        "Sử dụng biểu tượng cảm xúc (emoji) 🌟",
        "Luôn có lời kêu gọi hành động (Ví dụ: 'Nhắn tin ngay')",
        "Giữ nội dung ngắn gọn, dễ đọc",
      ],
    },
    {
      title: "Bán hàng trên Facebook",
      icon: Facebook,
      color: "text-blue-600 bg-blue-100",
      tips: [
        "Tham gia các nhóm mua bán tại địa phương",
        "Đăng bài đều đặn (1-2 lần mỗi ngày)",
        "Trả lời bình luận của khách càng nhanh càng tốt",
        "Nhờ khách hàng cũ đánh giá/feedback",
        "Chia sẻ câu chuyện hậu trường đóng hàng",
      ],
    },
    {
      title: "Bắt đầu với Shopee/TikTok",
      icon: ShoppingBag,
      color: "text-orange-600 bg-orange-100",
      tips: [
        "Đăng ký tài khoản người bán",
        "Đăng tải hình ảnh rõ nét và mô tả chi tiết",
        "Đặt giá cả cạnh tranh",
        "Tạo mã giảm giá cho người theo dõi mới",
        "Tham gia các chương trình sale (11.11, 12.12)",
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-100 text-emerald-600 rounded-2xl mb-2">
          <BookOpen size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Học bán hàng</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Những bài học nhỏ giúp chị em tự tin buôn bán.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {guides.map((guide) => (
          <Card key={guide.title} className="h-full hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-violet-200 hover:-translate-y-1">
            <CardHeader className="flex flex-row items-center gap-4 pb-2 border-b border-slate-50">
              <div className={`p-3 rounded-xl ${guide.color}`}>
                <guide.icon size={24} />
              </div>
              <CardTitle className="text-xl text-slate-800">{guide.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-4">
                {guide.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-600">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
