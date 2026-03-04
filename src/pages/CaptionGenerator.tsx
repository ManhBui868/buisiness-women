import { useState } from "react";
import * as React from "react";
import { generateCaption } from "../lib/gemini";
import { Button } from "../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Input } from "../components/Input";
import { Label } from "../components/Label";
import { Textarea } from "../components/Textarea";
import { Loader2, Copy, Check, Sparkles } from "lucide-react";

export default function CaptionGenerator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    
    const formData = new FormData(e.currentTarget);
    const product = formData.get("product") as string;
    const customer = formData.get("customer") as string;
    const feature = formData.get("feature") as string;

    const caption = await generateCaption(product, customer, feature);
    setResult(caption || "");
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-pink-100 text-pink-600 rounded-2xl mb-2">
          <Sparkles size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Viết bài bán hàng</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Giúp bạn viết lời rao hàng hay cho Facebook & TikTok.
        </p>
      </div>

      <div className="grid md:grid-cols-1 gap-8">
        <Card className="border-slate-200 shadow-lg">
          <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-2xl">
            <CardTitle className="text-lg text-slate-700">Điền thông tin sản phẩm</CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="product">Tên sản phẩm của bạn</Label>
                <Input
                  id="product"
                  name="product"
                  placeholder="Ví dụ: Mật ong rừng, Khăn thổ cẩm..."
                  required
                  className="bg-slate-50 border-slate-200 focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customer">Bạn bán cho ai?</Label>
                <Input
                  id="customer"
                  name="customer"
                  placeholder="Ví dụ: Chị em văn phòng, Các bà nội trợ..."
                  required
                  className="bg-slate-50 border-slate-200 focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="feature">Sản phẩm có gì đặc biệt?</Label>
                <Textarea
                  id="feature"
                  name="feature"
                  placeholder="Ví dụ: Thơm ngon, không hóa chất, bền đẹp..."
                  required
                  className="bg-slate-50 border-slate-200 focus:bg-white transition-colors min-h-[100px]"
                />
              </div>

              <Button
                type="submit"
                className="w-full text-lg h-14 shadow-lg shadow-violet-200"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Đang viết bài...
                  </>
                ) : (
                  "Viết bài ngay ✨"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white border-violet-100 shadow-xl overflow-hidden ring-1 ring-violet-100">
              <CardHeader className="flex flex-row items-center justify-between bg-violet-50/50 border-b border-violet-100 p-4">
                <CardTitle className="text-lg text-violet-900 flex items-center gap-2">
                  <Sparkles size={18} className="text-violet-600" />
                  Bài viết gợi ý cho bạn
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="text-violet-700 hover:text-violet-900 hover:bg-violet-100"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-1" /> Đã chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-1" /> Sao chép
                    </>
                  )}
                </Button>
              </CardHeader>
              <CardContent className="p-6 md:p-8">
                <div className="whitespace-pre-wrap text-lg text-slate-800 leading-relaxed">
                  {result}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
