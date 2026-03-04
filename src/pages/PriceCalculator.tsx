import { useState } from "react";
import { Button } from "../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/Card";
import { Input } from "../components/Input";
import { Label } from "../components/Label";
import { Calculator, DollarSign, TrendingUp } from "lucide-react";

export default function PriceCalculator() {
  const [cost, setCost] = useState("");
  const [margin, setMargin] = useState("30");
  const [result, setResult] = useState<{
    price: number;
    profit: number;
    rangeLow: number;
    rangeHigh: number;
  } | null>(null);

  const calculate = () => {
    const costNum = parseFloat(cost);
    const marginNum = parseFloat(margin);

    if (isNaN(costNum) || isNaN(marginNum)) return;

    // Formula: Price = Cost / (1 - Margin%)
    // Or simple markup: Price = Cost * (1 + Margin%)
    // Let's use simple markup as it's easier for beginners to understand:
    // "If I want 30% profit on top of cost"
    
    const profit = costNum * (marginNum / 100);
    const price = costNum + profit;
    
    // Suggest a range +/- 10%
    const rangeLow = price * 0.9;
    const rangeHigh = price * 1.1;

    setResult({
      price,
      profit,
      rangeLow,
      rangeHigh,
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-orange-100 text-orange-600 rounded-2xl mb-2">
          <Calculator size={32} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Tính giá bán</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Giúp bạn tính toán xem nên bán giá bao nhiêu để có lời.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-slate-200 shadow-md h-full">
          <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-2xl">
            <CardTitle className="text-lg text-slate-700">Nhập chi phí</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6 md:p-8">
            <div className="space-y-2">
              <Label>Chi phí làm ra 1 sản phẩm</Label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-400 font-semibold">₫</span>
                <Input
                  type="number"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className="pl-8 bg-slate-50 border-slate-200 text-lg"
                  placeholder="0"
                />
              </div>
              <p className="text-xs text-slate-500">
                Bao gồm tiền nguyên liệu, nhân công, bao bì...
              </p>
            </div>

            <div className="space-y-2">
              <Label>Bạn muốn lãi bao nhiêu? (%)</Label>
              <div className="relative">
                <Input
                  type="number"
                  value={margin}
                  onChange={(e) => setMargin(e.target.value)}
                  placeholder="30"
                  className="bg-slate-50 border-slate-200 text-lg pr-8"
                />
                <span className="absolute right-3 top-3 text-slate-400 font-semibold">%</span>
              </div>
              <p className="text-xs text-slate-500">
                Khuyên dùng: 30-50% cho đồ thủ công.
              </p>
            </div>

            <Button onClick={calculate} className="w-full text-lg h-12 mt-4 shadow-lg shadow-orange-100 bg-orange-600 hover:bg-orange-700 text-white">
              <Calculator className="mr-2 h-5 w-5" />
              Tính giá bán
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {result ? (
            <Card className="bg-white border-emerald-100 shadow-xl ring-1 ring-emerald-100 h-full">
              <CardHeader className="bg-emerald-50/50 border-b border-emerald-100 p-6">
                <CardTitle className="text-emerald-800 flex items-center gap-2">
                  <TrendingUp size={20} />
                  Kết quả tính toán
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 p-6 md:p-8">
                <div>
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wide mb-1">
                    Giá bán khuyên dùng
                  </p>
                  <div className="text-5xl font-bold text-emerald-600 mb-2">
                    {result.price.toLocaleString('vi-VN')} <span className="text-2xl text-emerald-400">₫</span>
                  </div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium">
                    Tiền lời: {result.profit.toLocaleString('vi-VN')} ₫ / sản phẩm
                  </div>
                </div>

                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3">
                  <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">
                    Khoảng giá tham khảo
                  </p>
                  <div className="flex justify-between items-center">
                    <div className="text-center">
                      <div className="text-lg font-semibold text-slate-700">
                        {result.rangeLow.toLocaleString('vi-VN')} ₫
                      </div>
                      <div className="text-xs text-slate-400">Giá thấp</div>
                    </div>
                    <div className="h-px w-12 bg-slate-300"></div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-slate-700">
                        {result.rangeHigh.toLocaleString('vi-VN')} ₫
                      </div>
                      <div className="text-xs text-slate-400">Giá cao</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 pt-2 border-t border-slate-200 mt-2">
                    * Giá thấp để bán nhanh, giá cao nếu sản phẩm chất lượng tốt.
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-center bg-slate-50/50">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-300">
                <DollarSign size={32} />
              </div>
              <p className="text-lg font-medium text-slate-500">Nhập chi phí để xem giá bán</p>
              <p className="text-sm text-slate-400 mt-1">Kết quả sẽ hiện ở đây</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
