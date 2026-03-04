import { useState, useRef, useEffect } from "react";
import * as React from "react";
import { Button } from "../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Input } from "../components/Input";
import { Label } from "../components/Label";
import { Download, Upload, RefreshCw, Image as ImageIcon } from "lucide-react";
import { generateSlogan } from "../lib/gemini";

export default function PosterGenerator() {
  const [image, setImage] = useState<string | null>(null);
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [slogan, setSlogan] = useState("");
  const [loadingSlogan, setLoadingSlogan] = useState(false);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerateSlogan = async () => {
    if (!productName) return;
    setLoadingSlogan(true);
    const generated = await generateSlogan(productName);
    setSlogan(generated || "");
    setLoadingSlogan(false);
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.src = image;
    img.onload = () => {
      // Set canvas size to a square for social media
      canvas.width = 1080;
      canvas.height = 1080;

      // Draw image (cover)
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);

      // Add overlay gradient at bottom
      const gradient = ctx.createLinearGradient(0, canvas.height - 400, 0, canvas.height);
      gradient.addColorStop(0, "transparent");
      gradient.addColorStop(1, "rgba(0,0,0,0.8)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, canvas.height - 400, canvas.width, 400);

      // Text settings
      ctx.textAlign = "center";
      ctx.fillStyle = "white";

      // Product Name
      ctx.font = "bold 80px Inter, sans-serif";
      ctx.fillText(productName, canvas.width / 2, canvas.height - 220);

      // Slogan
      ctx.font = "italic 40px Inter, sans-serif";
      ctx.fillText(slogan, canvas.width / 2, canvas.height - 150);

      // Price badge
      if (price) {
        ctx.beginPath();
        ctx.arc(canvas.width - 150, 150, 120, 0, 2 * Math.PI);
        ctx.fillStyle = "#7c3aed"; // Violet-600
        ctx.fill();
        
        ctx.fillStyle = "white";
        ctx.font = "bold 60px Inter, sans-serif";
        ctx.fillText(price, canvas.width - 150, 170);
      }
    };
  };

  useEffect(() => {
    if (image) {
      drawCanvas();
    }
  }, [image, productName, price, slogan]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement("a");
    link.download = `poster-${productName.replace(/\s+/g, "-").toLowerCase()}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-purple-100 text-purple-600 rounded-2xl mb-2">
          <ImageIcon size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Làm ảnh poster sản phẩm</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Tự thiết kế ảnh đẹp để đăng bán hàng.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="border-slate-200 shadow-md">
            <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-2xl">
              <CardTitle className="text-lg text-slate-700">1. Chọn ảnh sản phẩm</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-violet-200 border-dashed rounded-xl cursor-pointer bg-violet-50/50 hover:bg-violet-50 transition-colors group">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <div className="p-4 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                      <Upload className="w-8 h-8 text-violet-500" />
                    </div>
                    <p className="mb-2 text-sm text-slate-700 font-semibold">
                      Bấm vào đây để tải ảnh lên
                    </p>
                    <p className="text-xs text-slate-500">
                      Nên dùng ảnh vuông cho đẹp
                    </p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-md">
            <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-2xl">
              <CardTitle className="text-lg text-slate-700">2. Điền thông tin</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 p-6">
              <div className="space-y-2">
                <Label>Tên sản phẩm</Label>
                <Input
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Ví dụ: Khăn rằn"
                  className="bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-2">
                <Label>Giá bán (nếu muốn hiện trên ảnh)</Label>
                <Input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Ví dụ: 150k"
                  className="bg-slate-50 border-slate-200"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Câu mời chào ngắn (Slogan)</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleGenerateSlogan}
                    disabled={!productName || loadingSlogan}
                    className="text-violet-600 h-auto py-0 px-2 hover:bg-violet-50"
                  >
                    {loadingSlogan ? (
                      <RefreshCw className="w-3 h-3 animate-spin mr-1" />
                    ) : (
                      <RefreshCw className="w-3 h-3 mr-1" />
                    )}
                    Tự nghĩ giúp tôi
                  </Button>
                </div>
                <Input
                  value={slogan}
                  onChange={(e) => setSlogan(e.target.value)}
                  placeholder="Ví dụ: Đậm đà hương vị quê hương"
                  className="bg-slate-50 border-slate-200"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="overflow-hidden bg-slate-100 border-slate-200 shadow-inner">
            <CardHeader className="bg-white border-b border-slate-200">
              <CardTitle className="text-lg text-slate-700">Xem trước ảnh</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center p-6 md:p-8 bg-slate-50">
              {image ? (
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto max-w-[400px] shadow-2xl rounded-lg ring-4 ring-white"
                />
              ) : (
                <div className="w-full max-w-[400px] aspect-square bg-white border-2 border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-slate-400 gap-2">
                  <ImageIcon size={48} className="opacity-20" />
                  <span>Chưa có ảnh</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Button
            onClick={handleDownload}
            disabled={!image}
            className="w-full text-lg h-14 shadow-xl shadow-violet-200"
            size="lg"
          >
            <Download className="mr-2 h-5 w-5" />
            Tải ảnh về máy
          </Button>
        </div>
      </div>
    </div>
  );
}
