import { useState } from "react";
import { generateReply } from "../lib/gemini";
import { Button } from "../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Input } from "../components/Input";
import { Label } from "../components/Label";
import { Textarea } from "../components/Textarea";
import { Loader2, Copy, Check, MessageCircle, Sparkles } from "lucide-react";

export default function CustomerReply() {
  const [loading, setLoading] = useState(false);
  const [reply, setReply] = useState("");
  const [copied, setCopied] = useState(false);
  const [question, setQuestion] = useState("");
  const [context, setContext] = useState("");

  const commonQuestions = [
    "Sản phẩm này còn không?",
    "Phí ship bao nhiêu?",
    "Có giảm giá không?",
    "Có những size nào?",
    "Bao lâu thì nhận được hàng?",
  ];

  const handleGenerate = async () => {
    if (!question) return;
    setLoading(true);
    setReply("");
    
    const response = await generateReply(question, context);
    setReply(response || "");
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(reply);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-blue-100 text-blue-600 rounded-2xl mb-2">
          <MessageCircle size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Trả lời tin nhắn khách</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Giúp bạn trả lời khách hàng lịch sự và nhanh chóng.
        </p>
      </div>

      <div className="grid md:grid-cols-1 gap-8">
        <Card className="border-slate-200 shadow-lg">
          <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-2xl">
            <CardTitle className="text-lg text-slate-700">Khách hỏi gì?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="space-y-3">
              <Label>Chọn câu hỏi thường gặp</Label>
              <div className="flex flex-wrap gap-2">
                {commonQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => setQuestion(q)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-blue-50 hover:text-blue-700 transition-colors border border-transparent hover:border-blue-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="question">Hoặc chép câu hỏi của khách vào đây</Label>
              <Textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ví dụ: Shop ơi cái này còn không?"
                className="min-h-[100px] bg-slate-50 border-slate-200 focus:bg-white transition-colors"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="context">Thông tin thêm (Ví dụ: Còn hàng, giá ship...)</Label>
              <Input
                id="context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Ví dụ: Còn size M, Phí ship 30k..."
                className="bg-slate-50 border-slate-200 focus:bg-white transition-colors"
              />
              <p className="text-xs text-slate-500">
                Thêm thông tin để AI trả lời chính xác hơn.
              </p>
            </div>

            <Button
              onClick={handleGenerate}
              className="w-full text-lg h-14 shadow-lg shadow-blue-100 bg-blue-600 hover:bg-blue-700 text-white"
              disabled={loading || !question}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Đang viết câu trả lời...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Tạo câu trả lời ✨
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {reply && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <Card className="bg-white border-blue-100 shadow-xl overflow-hidden ring-1 ring-blue-100">
              <CardHeader className="flex flex-row items-center justify-between bg-blue-50/50 border-b border-blue-100 p-4">
                <CardTitle className="text-lg text-blue-900 flex items-center gap-2">
                  <MessageCircle size={18} className="text-blue-600" />
                  Gợi ý trả lời
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="text-blue-700 hover:text-blue-900 hover:bg-blue-100"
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
                  {reply}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
