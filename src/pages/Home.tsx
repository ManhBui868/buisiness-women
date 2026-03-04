import { Link } from "react-router-dom";
import { MessageSquare, Image, Calculator, BookOpen, Sparkles, ArrowRight, Heart, Users, Globe } from "lucide-react";
import { Card, CardContent } from "../components/Card";
import { Button } from "../components/Button";

export default function Home() {
  const features = [
    {
      title: "Viết bài bán hàng",
      description: "Viết lời rao hàng hấp dẫn cho Facebook và TikTok.",
      icon: MessageSquare,
      path: "/captions",
      color: "bg-pink-100 text-pink-600",
      hover: "group-hover:bg-pink-600 group-hover:text-white",
    },
    {
      title: "Làm ảnh sản phẩm",
      description: "Tự thiết kế ảnh đẹp để đăng bán mà không cần biết kỹ thuật.",
      icon: Image,
      path: "/posters",
      color: "bg-purple-100 text-purple-600",
      hover: "group-hover:bg-purple-600 group-hover:text-white",
    },
    {
      title: "Tính giá bán",
      description: "Giúp bạn tính toán giá bán hợp lý để có lời.",
      icon: Calculator,
      path: "/pricing",
      color: "bg-orange-100 text-orange-600",
      hover: "group-hover:bg-orange-600 group-hover:text-white",
    },
    {
      title: "Trả lời tin nhắn",
      description: "Soạn câu trả lời nhanh và thân thiện cho khách.",
      icon: Sparkles,
      path: "/replies",
      color: "bg-blue-100 text-blue-600",
      hover: "group-hover:bg-blue-600 group-hover:text-white",
    },
    {
      title: "Học bán hàng",
      description: "Hướng dẫn đơn giản cho người mới bắt đầu.",
      icon: BookOpen,
      path: "/learn",
      color: "bg-emerald-100 text-emerald-600",
      hover: "group-hover:bg-emerald-600 group-hover:text-white",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12 md:py-16 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 text-pink-700 text-sm font-medium mb-4 border border-pink-100">
          <Heart size={16} className="fill-pink-700" />
          <span>Dành tặng phụ nữ khởi nghiệp</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Trợ lý AI giúp phụ nữ <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 to-violet-600">
            bán hàng online dễ dàng
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
          SheBiz AI hỗ trợ chị em tạo nội dung bán hàng, thiết kế poster và trả lời khách hàng chỉ trong vài giây.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/captions">
            <Button size="lg" className="w-full sm:w-auto rounded-full px-8 shadow-xl shadow-pink-200 bg-pink-600 hover:bg-pink-700 border-none text-white">
              Bắt đầu ngay
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <Link to="/learn">
            <Button variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8 border-2 border-slate-200 hover:border-pink-200 hover:bg-pink-50 text-slate-700">
              Xem hướng dẫn
            </Button>
          </Link>
        </div>
      </div>

      {/* Welcome & Features */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800">Xin chào! Bạn cần giúp gì hôm nay?</h2>
          <p className="text-slate-500 mt-2">Chọn một công cụ bên dưới để bắt đầu</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link key={feature.path} to={feature.path} className="block group">
              <Card className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border-slate-100 hover:border-pink-100 bg-white rounded-2xl">
                <CardContent className="p-8 flex flex-col items-start space-y-4">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.color} transition-colors duration-300 ${feature.hover} mb-2`}
                  >
                    <feature.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-pink-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Social Impact Section */}
      <div className="bg-gradient-to-br from-violet-50 to-pink-50 rounded-3xl p-8 md:p-12 border border-violet-100">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl font-bold text-slate-900">Sứ mệnh của SheBiz AI</h2>
          <p className="text-lg text-slate-700 leading-relaxed">
            Chúng tôi tin rằng công nghệ có thể giúp phụ nữ tiếp cận thị trường số và phát triển kinh doanh bền vững.
            SheBiz AI được tạo ra để đồng hành cùng:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Phụ nữ nông thôn</h3>
              <p className="text-sm text-slate-600">Mang nông sản và sản phẩm thủ công đến với khách hàng thành phố.</p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe size={24} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Phụ nữ dân tộc</h3>
              <p className="text-sm text-slate-600">Giới thiệu văn hóa và đặc sản địa phương ra thị trường rộng lớn.</p>
            </div>
            
            <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/50 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={24} />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">Phụ nữ lớn tuổi</h3>
              <p className="text-sm text-slate-600">Xóa bỏ rào cản công nghệ để bắt đầu kinh doanh nhỏ tại nhà.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
